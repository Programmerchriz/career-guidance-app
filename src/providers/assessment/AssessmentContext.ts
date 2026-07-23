import { createContext } from "react";

import type {
  AssessmentAnswers,
  AssessmentQuestion,
  AssessmentScore,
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
  hasSavedProgress: boolean;
  hasUnsavedChanges: boolean;
  error: string | null;

  setAnswer: (
    questionId: string,
    score: AssessmentScore,
  ) => void;

  goToPreviousQuestion: () => void;
  goToNextQuestion: () => void;
  goToQuestion: (index: number) => void;
  completeAssessment: () => void;
  reviewAnswers: () => void;
  resetAssessment: () => void;
  retryLoading: () => void;
  validateAssessment: () => boolean;
}

export const AssessmentContext =
  createContext<AssessmentContextValue | null>(
    null,
  );