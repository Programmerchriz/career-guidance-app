import type {
  AssessmentCategory,
} from "./assessment";

export type RecommendationStatus =
  | "PENDING"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED";

export interface RecommendationCareer {
  id: string;
  slug: string;
  title: string;
  description: string;
  industry: string;
  industries: string[];
  educationLevel: string;
  educationPaths: string[];
  skills: string[];
  salaryRange: string | null;
  outlook: string | null;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CareerRecommendation {
  id: string;
  batchId: string;
  careerId: string;
  rank: number;
  matchScore: number;
  similarityScore: number | null;
  categoryAlignmentScore: number | null;
  primaryCategory: AssessmentCategory | null;
  secondaryCategory: AssessmentCategory | null;
  primaryCategoryAlignment: number | null;
  secondaryCategoryAlignment: number | null;
  categoryAlignment: unknown;
  matchReasons: unknown;
  deterministicDetails: unknown;
  explanation: string | null;
  aiExplanation: string | null;
  career: RecommendationCareer;
  createdAt: string;
  updatedAt: string;
}

export interface RecommendationBatch {
  id: string;
  userId: string;
  assessmentResultId: string;
  status: RecommendationStatus;
  algorithmVersion: string;
  deterministicSnapshot: unknown;
  failureReason: string | null;
  failureDetails: unknown;
  startedAt: string | null;
  completedAt: string | null;
  failedAt: string | null;
  recommendations: CareerRecommendation[];
  createdAt: string;
  updatedAt: string;
}

export interface SavedCareer {
  id: string;
  userId: string;
  careerId: string;
  career: RecommendationCareer;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationData {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

export interface RecommendationHistoryData {
  batches: RecommendationBatch[];
  pagination: PaginationData;
}

export interface SavedCareerListData {
  savedCareers: SavedCareer[];
  pagination: PaginationData;
}

export interface RemoveSavedCareerData {
  careerId: string;
  removed: boolean;
}

export interface GenerateRecommendationPayload {
  assessmentId: string;
  limit?: number;
}

export interface GenerateRecommendationData {
  batch: RecommendationBatch;
  alreadyGenerated: boolean;
  aiUsedFallback?: boolean;
  aiError?: string;
}

export interface RecommendationApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export class RecommendationApiError extends Error {
  constructor(
    message: string,
    readonly statusCode: number,
  ) {
    super(message);
  }
}