export interface SavedCareer {
  id: string;
  userId: string;
  careerId: string;
  createdAt: string;
  updatedAt: string;

  career: {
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
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
  };
}

export interface SavedCareerData {
  savedCareers: SavedCareer[];

  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface SavedCareerResponse {
  success: boolean;
  message: string;
  data: SavedCareerData;
}

export interface RemoveSavedCareerResponse {
  success: boolean;
  message: string;

  data: {
    careerId: string;
    removed: boolean;
  };
}