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
