import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  getAssessmentQuestions,
  resumeAssessment,
  saveAssessmentDraft,
  submitAssessment,
} from "@/lib/assessment";

import { AssessmentContext } from "./AssessmentContext";

import type {
  AssessmentAnswers,
  AssessmentLocalState,
  AssessmentQuestion,
  AssessmentResponseInput,
  AssessmentScore,
  AssessmentSubmissionData,
} from "@/types/assessment";

const STORAGE_KEY = "career-guidance:assessment-progress";

const AUTOSAVE_DELAY = 800;

interface AssessmentProviderProps {
  children: ReactNode;
}

export default function AssessmentProvider({
  children,
}: AssessmentProviderProps) {
  const [questions, setQuestions] = useState<AssessmentQuestion[]>([]);

  const [answers, setAnswers] = useState<AssessmentAnswers>({});

  const [currentIndex, setCurrentIndex] = useState(0);

  const [isComplete, setIsComplete] = useState(false);

  const [isLoading, setIsLoading] = useState(true);

  const [isSaving, setIsSaving] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const [error, setError] = useState<string | null>(null);

  const [saveError, setSaveError] = useState<string | null>(null);

  const [submissionError, setSubmissionError] = useState<string | null>(null);

  const [submissionResult, setSubmissionResult] =
    useState<AssessmentSubmissionData | null>(null);

  const [reloadKey, setReloadKey] = useState(0);

  const hasHydratedRef = useRef(false);
  const lastSavedSnapshotRef = useRef("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadAssessment() {
      try {
        setError(null);

        const [assessmentQuestions, serverDraft] = await Promise.all([
          getAssessmentQuestions(controller.signal),
          resumeAssessment(controller.signal),
        ]);

        if (controller.signal.aborted) {
          return;
        }

        const restoredState = resolveInitialState(
          assessmentQuestions,
          serverDraft,
        );

        setQuestions(assessmentQuestions);
        setAnswers(restoredState.answers);
        setCurrentIndex(restoredState.currentIndex);

        lastSavedSnapshotRef.current = createSnapshot(
          restoredState.answers,
          restoredState.currentIndex,
        );

        hasHydratedRef.current = true;
      } catch (caughtError) {
        if (
          caughtError instanceof DOMException &&
          caughtError.name === "AbortError"
        ) {
          return;
        }

        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "Unable to load the assessment.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadAssessment();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  useEffect(() => {
    if (!hasHydratedRef.current || questions.length === 0 || submissionResult) {
      return;
    }

    const snapshot = createSnapshot(answers, currentIndex);

    if (snapshot === lastSavedSnapshotRef.current) {
      return;
    }

    const localState: AssessmentLocalState = {
      answers,
      currentIndex,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(localState));

    const timeout = window.setTimeout(async () => {
      try {
        setIsSaving(true);
        setSaveError(null);

        await saveAssessmentDraft(answersToResponses(answers), currentIndex);

        lastSavedSnapshotRef.current = snapshot;

        setHasUnsavedChanges(false);
      } catch (caughtError) {
        setSaveError(
          caughtError instanceof Error
            ? caughtError.message
            : "Unable to save assessment progress.",
        );
      } finally {
        setIsSaving(false);
      }
    }, AUTOSAVE_DELAY);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [answers, currentIndex, questions.length, submissionResult]);

  useEffect(() => {
    function handleBeforeUnload(event: BeforeUnloadEvent) {
      if (!hasUnsavedChanges) {
        return;
      }

      event.preventDefault();
      event.returnValue = "";
    }

    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [hasUnsavedChanges]);

  const currentQuestion = questions[currentIndex];

  const answeredQuestions = useMemo(
    () => Object.keys(answers).length,
    [answers],
  );

  const selectedScore = currentQuestion
    ? answers[currentQuestion.id]
    : undefined;

  const setAnswer = useCallback(
    (questionId: string, score: AssessmentScore) => {
      setAnswers((currentAnswers) => ({
        ...currentAnswers,
        [questionId]: score,
      }));

      setHasUnsavedChanges(true);
      setSaveError(null);
    },
    [],
  );

  const goToPreviousQuestion = useCallback(() => {
    setCurrentIndex((index) => Math.max(index - 1, 0));

    setHasUnsavedChanges(true);
  }, []);

  const goToNextQuestion = useCallback(() => {
    setCurrentIndex((index) =>
      Math.min(index + 1, Math.max(questions.length - 1, 0)),
    );

    setHasUnsavedChanges(true);
  }, [questions.length]);

  const completeAssessment = useCallback(() => {
    const isValid = questions.every(
      (question) => answers[question.id] !== undefined,
    );

    if (!isValid) {
      setSubmissionError("All assessment questions must be answered.");
      return;
    }

    setIsComplete(true);
    setSubmissionError(null);
  }, [answers, questions]);

  const reviewAnswers = useCallback(() => {
    setIsComplete(false);
    setCurrentIndex(Math.max(questions.length - 1, 0));
  }, [questions.length]);

  const resetAssessment = useCallback(async () => {
    localStorage.removeItem(STORAGE_KEY);

    setAnswers({});
    setCurrentIndex(0);
    setIsComplete(false);
    setSubmissionResult(null);
    setSubmissionError(null);
    setSaveError(null);

    const emptySnapshot = createSnapshot({}, 0);

    lastSavedSnapshotRef.current = emptySnapshot;

    try {
      setIsSaving(true);

      await saveAssessmentDraft([], 0);

      setHasUnsavedChanges(false);
    } catch (caughtError) {
      setSaveError(
        caughtError instanceof Error
          ? caughtError.message
          : "Unable to reset assessment progress.",
      );
    } finally {
      setIsSaving(false);
    }
  }, []);

  const submit = useCallback(async () => {
    const isValid = questions.every(
      (question) => answers[question.id] !== undefined,
    );

    if (!isValid) {
      setSubmissionError(
        "All assessment questions must be answered before submission.",
      );
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmissionError(null);

      const result = await submitAssessment(answersToResponses(answers));

      localStorage.removeItem(STORAGE_KEY);

      setSubmissionResult(result);
      setHasUnsavedChanges(false);
    } catch (caughtError) {
      setSubmissionError(
        caughtError instanceof Error
          ? caughtError.message
          : "Unable to submit assessment.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }, [answers, questions]);

  const retryLoading = useCallback(() => {
    hasHydratedRef.current = false;
    setIsLoading(true);
    setReloadKey((key) => key + 1);
  }, []);

  const value = useMemo(
    () => ({
      questions,
      answers,
      currentIndex,
      currentQuestion,
      selectedScore,
      answeredQuestions,
      totalQuestions: questions.length,
      isComplete,
      isLoading,
      isSaving,
      isSubmitting,
      hasUnsavedChanges,
      error,
      saveError,
      submissionError,
      submissionResult,
      setAnswer,
      goToPreviousQuestion,
      goToNextQuestion,
      completeAssessment,
      reviewAnswers,
      resetAssessment,
      retryLoading,
      submit,
    }),
    [
      questions,
      answers,
      currentIndex,
      currentQuestion,
      selectedScore,
      answeredQuestions,
      isComplete,
      isLoading,
      isSaving,
      isSubmitting,
      hasUnsavedChanges,
      error,
      saveError,
      submissionError,
      submissionResult,
      setAnswer,
      goToPreviousQuestion,
      goToNextQuestion,
      completeAssessment,
      reviewAnswers,
      resetAssessment,
      retryLoading,
      submit,
    ],
  );

  return (
    <AssessmentContext.Provider value={value}>
      {children}
    </AssessmentContext.Provider>
  );
}

function resolveInitialState(
  questions: AssessmentQuestion[],
  serverDraft: {
    responses: AssessmentResponseInput[];
    currentQuestionIndex: number;
    updatedAt: string;
  } | null,
) {
  const localState = readLocalState();

  const validQuestionIds = new Set(questions.map((question) => question.id));

  const serverUpdatedAt = serverDraft
    ? new Date(serverDraft.updatedAt).getTime()
    : 0;

  const localUpdatedAt = localState
    ? new Date(localState.updatedAt).getTime()
    : 0;

  if (localState && localUpdatedAt > serverUpdatedAt) {
    return {
      answers: filterValidAnswers(localState.answers, validQuestionIds),
      currentIndex: clampIndex(localState.currentIndex, questions.length),
    };
  }

  if (serverDraft) {
    return {
      answers: responsesToAnswers(serverDraft.responses, validQuestionIds),
      currentIndex: clampIndex(
        serverDraft.currentQuestionIndex,
        questions.length,
      ),
    };
  }

  return {
    answers: {},
    currentIndex: 0,
  };
}

function readLocalState(): AssessmentLocalState | null {
  try {
    const savedValue = localStorage.getItem(STORAGE_KEY);

    if (!savedValue) {
      return null;
    }

    const parsedValue = JSON.parse(savedValue) as Partial<AssessmentLocalState>;

    if (
      !parsedValue.answers ||
      typeof parsedValue.answers !== "object" ||
      typeof parsedValue.currentIndex !== "number"
    ) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return {
      answers: parsedValue.answers as AssessmentAnswers,
      currentIndex: parsedValue.currentIndex,
      updatedAt:
        typeof parsedValue.updatedAt === "string"
          ? parsedValue.updatedAt
          : new Date(0).toISOString(),
    };
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

function filterValidAnswers(
  answers: AssessmentAnswers,
  validQuestionIds: Set<string>,
) {
  return Object.fromEntries(
    Object.entries(answers).filter(
      ([questionId, score]) =>
        validQuestionIds.has(questionId) && isAssessmentScore(score),
    ),
  ) as AssessmentAnswers;
}

function responsesToAnswers(
  responses: AssessmentResponseInput[],
  validQuestionIds: Set<string>,
) {
  return Object.fromEntries(
    responses
      .filter(
        (response) =>
          validQuestionIds.has(response.questionId) &&
          isAssessmentScore(response.score),
      )
      .map((response) => [response.questionId, response.score]),
  ) as AssessmentAnswers;
}

function answersToResponses(
  answers: AssessmentAnswers,
): AssessmentResponseInput[] {
  return Object.entries(answers).map(([questionId, score]) => ({
    questionId,
    score,
  }));
}

function clampIndex(index: number, questionCount: number) {
  return Math.min(Math.max(index, 0), Math.max(questionCount - 1, 0));
}

function createSnapshot(answers: AssessmentAnswers, currentIndex: number) {
  return JSON.stringify({
    answers,
    currentIndex,
  });
}

function isAssessmentScore(value: unknown): value is AssessmentScore {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= 5
  );
}
