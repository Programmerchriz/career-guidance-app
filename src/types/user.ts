export interface User {
  id: string;
  neonUserId: string;

  email: string;
  name: string | null;
  username: string | null;
  bio: string | null;
  avatarUrl: string | null;

  createdAt?: string;
  updatedAt?: string;
};

export interface UserProfile {
  id: string;
  neonUserId: string;
  email: string;
  fullName: string | null;
  avatarUrl: string | null;
  role: "USER" | "ADMIN";
  createdAt: string;
  updatedAt: string;
}

export interface UserProfileResponse {
  success: boolean;
  message: string;
  data: UserProfile;
}

export interface UpdateProfileInput {
  fullName: string;
}