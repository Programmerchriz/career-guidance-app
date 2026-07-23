import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { AssessmentContext } from "./AssessmentContext";
import { getAssessmentQuestions } from "@/lib/assessment";

import type {
  AssessmentAnswers,
  AssessmentLocalState,
  AssessmentQuestion,
  AssessmentScore,
} from "@/types/assessment";

const STORAGE_KEY = "career-guidance:assessment-progress";

const AUTOSAVE_DELAY = 500;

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
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);
  
  const [hasSavedProgress, setHasSavedProgress] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const hasHydratedRef = useRef(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadQuestions() {
      try {
        setIsLoading(true);
        setError(null);

        const assessmentQuestions = await getAssessmentQuestions(
          controller.signal,
        );

        setQuestions(assessmentQuestions);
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

    void loadQuestions();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  useEffect(() => {
    if (questions.length === 0 || hasHydratedRef.current) {
      return;
    }

    hasHydratedRef.current = true;

    const savedState = readSavedAssessment();

    if (!savedState) {
      return;
    }

    const validQuestionIds = new Set(questions.map((question) => question.id));

    const validAnswers = Object.fromEntries(
      Object.entries(savedState.answers).filter(
        ([questionId, score]) =>
          validQuestionIds.has(questionId) && isAssessmentScore(score),
      ),
    ) as AssessmentAnswers;

    const maximumIndex = Math.max(questions.length - 1, 0);

    const restoredIndex = Math.min(
      Math.max(savedState.currentIndex, 0),
      maximumIndex,
    );

    setAnswers(validAnswers);
    setCurrentIndex(restoredIndex);
    setIsComplete(
      savedState.isComplete &&
        Object.keys(validAnswers).length === questions.length,
    );
    setHasSavedProgress(true);
    setHasUnsavedChanges(false);
  }, [questions]);

  useEffect(() => {
    if (!hasHydratedRef.current || questions.length === 0) {
      return;
    }

    setIsSaving(true);

    const timeout = window.setTimeout(() => {
      const state: AssessmentLocalState = {
        answers,
        currentIndex,
        isComplete,
        updatedAt: new Date().toISOString(),
      };

      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

      setHasSavedProgress(true);
      setHasUnsavedChanges(false);
      setIsSaving(false);
    }, AUTOSAVE_DELAY);

    return () => {
      window.clearTimeout(timeout);
    };
  }, [answers, currentIndex, isComplete, questions.length]);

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

  const goToQuestion = useCallback(
    (index: number) => {
      const maximumIndex = Math.max(questions.length - 1, 0);

      setCurrentIndex(Math.min(Math.max(index, 0), maximumIndex));

      setHasUnsavedChanges(true);
    },
    [questions.length],
  );

  const validateAssessment = useCallback(() => {
    if (questions.length === 0) {
      return false;
    }

    return questions.every((question) => answers[question.id] !== undefined);
  }, [answers, questions]);

  const completeAssessment = useCallback(() => {
    if (!validateAssessment()) {
      return;
    }

    setIsComplete(true);
    setHasUnsavedChanges(true);
  }, [validateAssessment]);

  const reviewAnswers = useCallback(() => {
    setIsComplete(false);
    setCurrentIndex(Math.max(questions.length - 1, 0));
    setHasUnsavedChanges(true);
  }, [questions.length]);

  const resetAssessment = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);

    setAnswers({});
    setCurrentIndex(0);
    setIsComplete(false);
    setHasSavedProgress(false);
    setHasUnsavedChanges(false);
  }, []);

  const retryLoading = useCallback(() => {
    hasHydratedRef.current = false;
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
      hasSavedProgress,
      hasUnsavedChanges,
      error,
      setAnswer,
      goToPreviousQuestion,
      goToNextQuestion,
      goToQuestion,
      completeAssessment,
      reviewAnswers,
      resetAssessment,
      retryLoading,
      validateAssessment,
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
      hasSavedProgress,
      hasUnsavedChanges,
      error,
      setAnswer,
      goToPreviousQuestion,
      goToNextQuestion,
      goToQuestion,
      completeAssessment,
      reviewAnswers,
      resetAssessment,
      retryLoading,
      validateAssessment,
    ],
  );

  return (
    <AssessmentContext.Provider value={value}>
      {children}
    </AssessmentContext.Provider>
  );
}

function readSavedAssessment(): AssessmentLocalState | null {
  try {
    const savedValue = localStorage.getItem(STORAGE_KEY);

    if (!savedValue) {
      return null;
    }

    const parsedValue = JSON.parse(savedValue) as Partial<AssessmentLocalState>;

    if (
      !parsedValue.answers ||
      typeof parsedValue.answers !== "object" ||
      typeof parsedValue.currentIndex !== "number" ||
      typeof parsedValue.isComplete !== "boolean"
    ) {
      localStorage.removeItem(STORAGE_KEY);
      return null;
    }

    return {
      answers: parsedValue.answers as AssessmentAnswers,
      currentIndex: parsedValue.currentIndex,
      isComplete: parsedValue.isComplete,
      updatedAt:
        typeof parsedValue.updatedAt === "string"
          ? parsedValue.updatedAt
          : new Date().toISOString(),
    };
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

function isAssessmentScore(value: unknown): value is AssessmentScore {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= 5
  );
}
