export type AssessmentCategory =
  | "REALISTIC"
  | "INVESTIGATIVE"
  | "ARTISTIC"
  | "SOCIAL"
  | "ENTERPRISING"
  | "CONVENTIONAL";

export interface AssessmentQuestion {
  id: string;
  question: string;
  category: AssessmentCategory;
  order: number;
}

export type AssessmentScore = 1 | 2 | 3 | 4 | 5;

export type AssessmentAnswers = Record<
  string,
  AssessmentScore
>;

export interface AssessmentQuestionsData {
  questions: AssessmentQuestion[];
}

export interface AssessmentApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface AssessmentLocalState {
  answers: AssessmentAnswers;
  currentIndex: number;
  isComplete: boolean;
  updatedAt: string;
}