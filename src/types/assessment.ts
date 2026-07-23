export type AssessmentCategory =
  | "REALISTIC"
  | "INVESTIGATIVE"
  | "ARTISTIC"
  | "SOCIAL"
  | "ENTERPRISING"
  | "CONVENTIONAL";

export type AssessmentStatus =
  | "IN_PROGRESS"
  | "COMPLETED";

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

export interface AssessmentResponseInput {
  questionId: string;
  score: AssessmentScore;
}

export interface AssessmentQuestionsData {
  questions: AssessmentQuestion[];
}

export interface AssessmentResumeData {
  assessmentId: string;
  status: AssessmentStatus;
  currentQuestionIndex: number;
  responses: AssessmentResponseInput[];
  createdAt: string;
  updatedAt: string;
}

export interface AssessmentDraftData {
  assessmentId: string;
  status: AssessmentStatus;
  currentQuestionIndex: number;
  saved: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AssessmentSubmissionData {
  assessmentId: string;
  status: AssessmentStatus;
  saved: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AssessmentLocalState {
  answers: AssessmentAnswers;
  currentIndex: number;
  updatedAt: string;
}

export interface AssessmentApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}