import { createContext } from "react";

import type {
  AssessmentAnswers,
  AssessmentQuestion,
  AssessmentScore,
  AssessmentSubmissionData,
} from "@/types/assessment";

export interface AssessmentContextValue {
  questions: AssessmentQuestion[];
  answers: AssessmentAnswers;
  currentIndex: number;
  currentQuestion?: AssessmentQuestion;
  selectedScore?: AssessmentScore;
  answeredQuestions: number;
  totalQuestions: number;

  isComplete: boolean;
  isLoading: boolean;
  isSaving: boolean;
  isSubmitting: boolean;
  hasUnsavedChanges: boolean;

  error: string | null;
  saveError: string | null;
  submissionError: string | null;
  submissionResult: AssessmentSubmissionData | null;

  setAnswer: (
    questionId: string,
    score: AssessmentScore,
  ) => void;

  goToPreviousQuestion: () => void;
  goToNextQuestion: () => void;
  completeAssessment: () => void;
  reviewAnswers: () => void;
  resetAssessment: () => Promise<void>;
  retryLoading: () => void;
  submit: () => Promise<void>;
}

export const AssessmentContext =
  createContext<AssessmentContextValue | null>(
    null,
  );