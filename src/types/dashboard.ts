export type DashboardAssessmentStatus =
  | "IN_PROGRESS"
  | "COMPLETED";

export type DashboardRecommendationStatus =
  | "PENDING"
  | "PROCESSING"
  | "COMPLETED"
  | "FAILED";

export interface DashboardRiasecScore {
  category: string;
  totalScore: number;
  maximumScore: number;
  percentage: number;
  responseCount: number;
}

export interface DashboardCareer {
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
}

export interface DashboardAssessment {
  id: string;
  status: DashboardAssessmentStatus;
  currentQuestionIndex: number;
  primaryCareer: string | null;
  summary: string | null;
  scores: DashboardRiasecScore[];
  topCategory: DashboardRiasecScore | null;
  recommendation: {
    id: string;
    status: DashboardRecommendationStatus;
    createdAt: string;
    completedAt: string | null;
  } | null;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardSavedCareer {
  id: string;
  careerId: string;
  savedAt: string;
  career: DashboardCareer;
}

export interface DashboardRecommendation {
  id: string;
  assessmentResultId: string;
  status: DashboardRecommendationStatus;
  algorithmVersion: string;
  failureReason: string | null;
  primaryCategory: string | null;
  assessmentSummary: string | null;
  recommendationCount: number;
  topRecommendation: {
    id: string;
    rank: number;
    matchScore: number;
    explanation: string | null;
    career: DashboardCareer;
  } | null;
  createdAt: string;
  updatedAt: string;
  startedAt: string | null;
  completedAt: string | null;
  failedAt: string | null;
}

export interface DashboardOverview {
  user: {
    id: string;
    email: string;
    fullName: string | null;
    avatarUrl: string | null;
    role: "USER" | "ADMIN";
    createdAt: string;
    updatedAt: string;
  };
  statistics: {
    totalAssessments: number;
    completedAssessments: number;
    inProgressAssessments: number;
    savedCareers: number;
    recommendationSessions: number;
  };
  latestAssessment:
    | DashboardAssessment
    | null;
  recentAssessments: DashboardAssessment[];
  savedCareers: DashboardSavedCareer[];
  recentRecommendations:
    DashboardRecommendation[];
}

export interface DashboardOverviewResponse {
  success: boolean;
  message: string;
  data: DashboardOverview;
}