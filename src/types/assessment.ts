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

export interface AssessmentDraftPayload {
  responses: AssessmentResponseInput[];
  currentQuestionIndex: number;
  draftVersion: number;
}

export interface AssessmentDraftData {
  assessmentId: string;
  status: AssessmentStatus;
  currentQuestionIndex: number;
  draftVersion: number;
  saved: boolean;
  ignoredAsStale: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AssessmentResumeData {
  assessmentId: string;
  status: AssessmentStatus;
  currentQuestionIndex: number;
  draftVersion: number;
  responses: AssessmentResponseInput[];
  createdAt: string;
  updatedAt: string;
}

export interface AssessmentLocalState {
  answers: AssessmentAnswers;
  currentIndex: number;
  draftVersion: number;
  updatedAt: string;
}

export interface AssessmentCategoryScore {
  category: AssessmentCategory;
  totalScore: number;
  maximumScore: number;
  percentage: number;
  responseCount: number;
}

export interface RecommendationPromptAnswer {
  questionId: string;
  question: string;
  category: AssessmentCategory;
  score: number;
}

export interface RecommendationPromptPayload {
  version: string;
  assessmentType: "RIASEC";
  assessmentId: string;
  userId: string;
  primaryCategory: AssessmentCategory;
  secondaryCategory: AssessmentCategory | null;
  summary: string;
  categoryScores: AssessmentCategoryScore[];
  answers: RecommendationPromptAnswer[];
  instructions: string[];
}

export interface AssessmentSubmissionData {
  assessmentId: string;
  status: AssessmentStatus;
  saved: boolean;
  primaryCategory: AssessmentCategory;
  secondaryCategory: AssessmentCategory | null;
  summary: string;
  scores: AssessmentCategoryScore[];
  recommendationPayload: RecommendationPromptPayload;
  createdAt: string;
  updatedAt: string;
}

export interface AssessmentApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}