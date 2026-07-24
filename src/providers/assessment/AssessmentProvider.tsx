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
  submitAssessment,
} from "@/lib/assessment";

import { AssessmentSaveQueue } from "@/lib/assessment-save-queue";

import { AssessmentContext } from "./AssessmentContext";

import type {
  AssessmentAnswers,
  AssessmentDraftPayload,
  AssessmentLocalState,
  AssessmentQuestion,
  AssessmentResponseInput,
  AssessmentResumeData,
  AssessmentScore,
  AssessmentSubmissionData,
} from "@/types/assessment";

const STORAGE_KEY =
  "career-guidance:assessment-progress";

const AUTOSAVE_DELAY = 800;

interface AssessmentProviderProps {
  children: ReactNode;
}

export default function AssessmentProvider({
  children,
}: AssessmentProviderProps) {
  const [questions, setQuestions] = useState<
    AssessmentQuestion[]
  >([]);

  const [answers, setAnswers] =
    useState<AssessmentAnswers>({});

  const [currentIndex, setCurrentIndex] =
    useState(0);

  const [isComplete, setIsComplete] =
    useState(false);

  const [isLoading, setIsLoading] =
    useState(true);

  const [isSaving, setIsSaving] =
    useState(false);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [
    hasUnsavedChanges,
    setHasUnsavedChanges,
  ] = useState(false);

  const [error, setError] = useState<
    string | null
  >(null);

  const [saveError, setSaveError] =
    useState<string | null>(null);

  const [
    submissionError,
    setSubmissionError,
  ] = useState<string | null>(null);

  const [
    submissionResult,
    setSubmissionResult,
  ] =
    useState<AssessmentSubmissionData | null>(
      null,
    );

  const [reloadKey, setReloadKey] =
    useState(0);

  const hasHydratedRef = useRef(false);

  const lastSavedSnapshotRef =
    useRef("");

  const draftVersionRef = useRef(0);

  const saveQueueRef =
    useRef<AssessmentSaveQueue | null>(null);

  /*
   * Create the save queue after render.
   *
   * This avoids accessing refs while React is
   * rendering the provider.
   */
  useEffect(() => {
    const queue = new AssessmentSaveQueue(
      (result) => {
        draftVersionRef.current = Math.max(
          draftVersionRef.current,
          result.draftVersion,
        );

        /*
         * Only mark everything as saved when this
         * result represents the newest known draft.
         *
         * An older request may finish while a newer
         * snapshot is still queued.
         */
        if (
          result.draftVersion >=
          draftVersionRef.current
        ) {
          setIsSaving(false);
          setHasUnsavedChanges(false);
          setSaveError(null);

          const savedState =
            readLocalState();

          if (savedState) {
            lastSavedSnapshotRef.current =
              createSnapshotKey(
                savedState.answers,
                savedState.currentIndex,
              );
          }
        }
      },
      (caughtError) => {
        setIsSaving(false);
        setHasUnsavedChanges(true);

        setSaveError(
          caughtError instanceof Error
            ? caughtError.message
            : "Unable to save assessment progress.",
        );
      },
    );

    saveQueueRef.current = queue;

    return () => {
      queue.stop();

      if (saveQueueRef.current === queue) {
        saveQueueRef.current = null;
      }
    };
  }, []);

  /*
   * Load questions and restore progress.
   *
   * resolveInitialState() compares the local and
   * server drafts and returns the newest valid one.
   */
  useEffect(() => {
    const controller =
      new AbortController();

    async function loadAssessment() {
      try {
        setError(null);

        const [
          assessmentQuestions,
          serverDraft,
        ] = await Promise.all([
          getAssessmentQuestions(
            controller.signal,
          ),
          resumeAssessment(
            controller.signal,
          ),
        ]);

        if (controller.signal.aborted) {
          return;
        }

        const restoredState =
          resolveInitialState(
            assessmentQuestions,
            serverDraft,
          );

        /*
         * This is where server/local progress is
         * restored.
         */
        setQuestions(
          assessmentQuestions,
        );

        setAnswers(
          restoredState.answers,
        );

        setCurrentIndex(
          restoredState.currentIndex,
        );

        draftVersionRef.current =
          restoredState.draftVersion;

        lastSavedSnapshotRef.current =
          createSnapshotKey(
            restoredState.answers,
            restoredState.currentIndex,
          );

        /*
         * Keep localStorage synchronized with
         * whichever source was selected.
         */
        const localState =
          createLocalState(
            restoredState.answers,
            restoredState.currentIndex,
            restoredState.draftVersion,
          );

        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(localState),
        );

        setHasUnsavedChanges(
          restoredState.needsServerSave,
        );

        hasHydratedRef.current = true;
      } catch (caughtError) {
        if (
          caughtError instanceof DOMException &&
          caughtError.name ===
            "AbortError"
        ) {
          return;
        }

        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "Unable to load the assessment.",
        );
      } finally {
        if (
          !controller.signal.aborted
        ) {
          setIsLoading(false);
        }
      }
    }

    void loadAssessment();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  /*
   * Store the newest state locally immediately,
   * then queue the complete snapshot for the
   * backend after the debounce delay.
   */
  useEffect(() => {
    if (
      !hasHydratedRef.current ||
      questions.length === 0 ||
      submissionResult
    ) {
      return;
    }

    const snapshotKey =
      createSnapshotKey(
        answers,
        currentIndex,
      );

    if (
      snapshotKey ===
        lastSavedSnapshotRef.current &&
      !hasUnsavedChanges
    ) {
      return;
    }

    const currentLocalState =
      createLocalState(
        answers,
        currentIndex,
        draftVersionRef.current,
      );

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(
        currentLocalState,
      ),
    );

    const timeoutId =
      window.setTimeout(() => {
        const queue =
          saveQueueRef.current;

        if (!queue) {
          return;
        }

        const nextVersion =
          draftVersionRef.current + 1;

        draftVersionRef.current =
          nextVersion;

        const versionedLocalState =
          createLocalState(
            answers,
            currentIndex,
            nextVersion,
          );

        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(
            versionedLocalState,
          ),
        );

        const payload: AssessmentDraftPayload =
          {
            responses:
              answersToResponses(
                answers,
              ),
            currentQuestionIndex:
              currentIndex,
            draftVersion:
              nextVersion,
          };

        setIsSaving(true);
        setSaveError(null);

        queue.enqueue(payload);
      }, AUTOSAVE_DELAY);

    return () => {
      window.clearTimeout(
        timeoutId,
      );
    };
  }, [
    answers,
    currentIndex,
    hasUnsavedChanges,
    questions.length,
    submissionResult,
  ]);

  useEffect(() => {
    function handleBeforeUnload(
      event: BeforeUnloadEvent,
    ) {
      if (
        !hasUnsavedChanges &&
        !isSaving
      ) {
        return;
      }

      event.preventDefault();
      event.returnValue = "";
    }

    window.addEventListener(
      "beforeunload",
      handleBeforeUnload,
    );

    return () => {
      window.removeEventListener(
        "beforeunload",
        handleBeforeUnload,
      );
    };
  }, [
    hasUnsavedChanges,
    isSaving,
  ]);

  const currentQuestion =
    questions[currentIndex];

  const answeredQuestions =
    useMemo(
      () =>
        Object.keys(answers).length,
      [answers],
    );

  const selectedScore =
    currentQuestion
      ? answers[currentQuestion.id]
      : undefined;

  const setAnswer = useCallback(
    (
      questionId: string,
      score: AssessmentScore,
    ) => {
      setAnswers(
        (currentAnswers) => ({
          ...currentAnswers,
          [questionId]: score,
        }),
      );

      setHasUnsavedChanges(true);
      setSaveError(null);
    },
    [],
  );

  const goToPreviousQuestion =
    useCallback(() => {
      setCurrentIndex((index) =>
        Math.max(index - 1, 0),
      );

      setHasUnsavedChanges(true);
    }, []);

  const goToNextQuestion =
    useCallback(() => {
      setCurrentIndex((index) =>
        Math.min(
          index + 1,
          Math.max(
            questions.length - 1,
            0,
          ),
        ),
      );

      setHasUnsavedChanges(true);
    }, [questions.length]);

  const completeAssessment =
    useCallback(() => {
      const isValid =
        questions.every(
          (question) =>
            answers[
              question.id
            ] !== undefined,
        );

      if (!isValid) {
        setSubmissionError(
          "All assessment questions must be answered.",
        );

        return;
      }

      setIsComplete(true);
      setSubmissionError(null);
    }, [answers, questions]);

  const reviewAnswers =
    useCallback(() => {
      setIsComplete(false);

      setCurrentIndex(
        Math.max(
          questions.length - 1,
          0,
        ),
      );
    }, [questions.length]);

  const resetAssessment =
    useCallback(async () => {
      const queue =
        saveQueueRef.current;

      queue?.clear();

      const nextVersion =
        draftVersionRef.current + 1;

      draftVersionRef.current =
        nextVersion;

      const emptyAnswers: AssessmentAnswers =
        {};

      const emptyLocalState =
        createLocalState(
          emptyAnswers,
          0,
          nextVersion,
        );

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(
          emptyLocalState,
        ),
      );

      lastSavedSnapshotRef.current =
        createSnapshotKey(
          emptyAnswers,
          0,
        );

      setAnswers(emptyAnswers);
      setCurrentIndex(0);
      setIsComplete(false);
      setSubmissionResult(null);
      setSubmissionError(null);
      setSaveError(null);
      setHasUnsavedChanges(true);
      setIsSaving(true);

      queue?.enqueue({
        responses: [],
        currentQuestionIndex: 0,
        draftVersion:
          nextVersion,
      });
    }, []);

  const submit =
    useCallback(async () => {
      const isValid =
        questions.every(
          (question) =>
            answers[
              question.id
            ] !== undefined,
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

        /*
         * Finish the newest queued draft save before
         * marking the assessment as completed.
         */
        await saveQueueRef.current?.flush();

        const result =
          await submitAssessment(
            answersToResponses(
              answers,
            ),
          );

        localStorage.removeItem(
          STORAGE_KEY,
        );

        saveQueueRef.current?.clear();

        setSubmissionResult(
          result,
        );

        setHasUnsavedChanges(
          false,
        );

        setIsSaving(false);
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

  const retryLoading =
    useCallback(() => {
      hasHydratedRef.current =
        false;

      setIsLoading(true);

      setReloadKey(
        (key) => key + 1,
      );
    }, []);

  const value = useMemo(
    () => ({
      questions,
      answers,
      currentIndex,
      currentQuestion,
      selectedScore,
      answeredQuestions,
      totalQuestions:
        questions.length,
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
    <AssessmentContext.Provider
      value={value}
    >
      {children}
    </AssessmentContext.Provider>
  );
}

interface RestoredAssessmentState {
  answers: AssessmentAnswers;
  currentIndex: number;
  draftVersion: number;
  needsServerSave: boolean;
}

function resolveInitialState(
  questions: AssessmentQuestion[],
  serverDraft:
    | AssessmentResumeData
    | null,
): RestoredAssessmentState {
  const localState =
    readLocalState();

  const validQuestionIds =
    new Set(
      questions.map(
        (question) =>
          question.id,
      ),
    );

  const serverUpdatedAt =
    serverDraft
      ? new Date(
          serverDraft.updatedAt,
        ).getTime()
      : 0;

  const localUpdatedAt =
    localState
      ? new Date(
          localState.updatedAt,
        ).getTime()
      : 0;

  const serverVersion =
    serverDraft?.draftVersion ??
    0;

  const localVersion =
    localState?.draftVersion ??
    0;

  const highestKnownVersion =
    Math.max(
      serverVersion,
      localVersion,
    );

  /*
   * Restore local progress when it is newer than
   * the server copy.
   *
   * needsServerSave is true so the local snapshot
   * will be queued for backend synchronization.
   */
  if (
    localState &&
    localUpdatedAt >
      serverUpdatedAt
  ) {
    return {
      answers:
        filterValidAnswers(
          localState.answers,
          validQuestionIds,
        ),

      currentIndex:
        clampIndex(
          localState.currentIndex,
          questions.length,
        ),

      draftVersion:
        highestKnownVersion,

      needsServerSave: true,
    };
  }

  /*
   * Otherwise restore the server draft.
   */
  if (serverDraft) {
    return {
      answers:
        responsesToAnswers(
          serverDraft.responses,
          validQuestionIds,
        ),

      currentIndex:
        clampIndex(
          serverDraft.currentQuestionIndex,
          questions.length,
        ),

      draftVersion:
        serverVersion,

      needsServerSave: false,
    };
  }

  /*
   * No local or server draft exists.
   */
  return {
    answers: {},
    currentIndex: 0,
    draftVersion: 0,
    needsServerSave: false,
  };
}

function readLocalState():
  | AssessmentLocalState
  | null {
  try {
    const savedValue =
      localStorage.getItem(
        STORAGE_KEY,
      );

    if (!savedValue) {
      return null;
    }

    const parsedValue =
      JSON.parse(
        savedValue,
      ) as Partial<AssessmentLocalState>;

    if (
      !parsedValue.answers ||
      typeof parsedValue.answers !==
        "object" ||
      typeof parsedValue.currentIndex !==
        "number"
    ) {
      localStorage.removeItem(
        STORAGE_KEY,
      );

      return null;
    }

    return {
      answers:
        parsedValue.answers as AssessmentAnswers,

      currentIndex:
        parsedValue.currentIndex,

      draftVersion:
        typeof parsedValue.draftVersion ===
          "number" &&
        Number.isInteger(
          parsedValue.draftVersion,
        ) &&
        parsedValue.draftVersion >= 0
          ? parsedValue.draftVersion
          : 0,

      updatedAt:
        typeof parsedValue.updatedAt ===
        "string"
          ? parsedValue.updatedAt
          : new Date(
              0,
            ).toISOString(),
    };
  } catch {
    localStorage.removeItem(
      STORAGE_KEY,
    );

    return null;
  }
}

function filterValidAnswers(
  answers: AssessmentAnswers,
  validQuestionIds: Set<string>,
) {
  return Object.fromEntries(
    Object.entries(
      answers,
    ).filter(
      ([questionId, score]) =>
        validQuestionIds.has(
          questionId,
        ) &&
        isAssessmentScore(
          score,
        ),
    ),
  ) as AssessmentAnswers;
}

function responsesToAnswers(
  responses:
    AssessmentResponseInput[],
  validQuestionIds: Set<string>,
) {
  return Object.fromEntries(
    responses
      .filter(
        (response) =>
          validQuestionIds.has(
            response.questionId,
          ) &&
          isAssessmentScore(
            response.score,
          ),
      )
      .map(
        (response) => [
          response.questionId,
          response.score,
        ],
      ),
  ) as AssessmentAnswers;
}

function answersToResponses(
  answers: AssessmentAnswers,
): AssessmentResponseInput[] {
  return Object.entries(
    answers,
  ).map(
    ([questionId, score]) => ({
      questionId,
      score,
    }),
  );
}

function clampIndex(
  index: number,
  questionCount: number,
) {
  return Math.min(
    Math.max(index, 0),
    Math.max(
      questionCount - 1,
      0,
    ),
  );
}

function createLocalState(
  currentAnswers:
    AssessmentAnswers,
  index: number,
  draftVersion: number,
): AssessmentLocalState {
  return {
    answers:
      currentAnswers,
    currentIndex: index,
    draftVersion,
    updatedAt:
      new Date().toISOString(),
  };
}

function createSnapshotKey(
  currentAnswers:
    AssessmentAnswers,
  index: number,
) {
  return JSON.stringify({
    answers:
      currentAnswers,
    currentIndex: index,
  });
}

function isAssessmentScore(
  value: unknown,
): value is AssessmentScore {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= 5
  );
}