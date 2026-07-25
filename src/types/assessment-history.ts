export type AssessmentStatus =
  | "IN_PROGRESS"
  | "COMPLETED";

export type RecommendationStatus =
  | "PENDING"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED";

export interface AssessmentScore {
  category: string;
  totalScore: number;
  maximumScore: number;
  percentage: number;
  responseCount: number;
}

export interface AssessmentHistoryItem {
  assessmentId: string;
  status: AssessmentStatus;
  currentQuestionIndex: number;
  primaryCareer: string | null;
  summary: string | null;
  scores: AssessmentScore[];
  responseCount: number;

  recommendation: {
    id: string;
    status: RecommendationStatus;
    createdAt: string;
    completedAt: string | null;
  } | null;

  createdAt: string;
  updatedAt: string;
}

export interface AssessmentDetail
  extends AssessmentHistoryItem {
  responses: Array<{
    id: string;
    questionId: string;
    question: string;
    category: string;
    order: number;
    score: number;
    createdAt: string;
  }>;
}

export interface AssessmentHistoryData {
  assessments: AssessmentHistoryItem[];

  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface AssessmentHistoryResponse {
  success: boolean;
  message: string;
  data: AssessmentHistoryData;
}

export interface AssessmentDetailResponse {
  success: boolean;
  message: string;
  data: AssessmentDetail;
}