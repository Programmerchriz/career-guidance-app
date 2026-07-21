import { authClient } from "@/lib/auth";

export type AuthUser =
  Awaited<
    ReturnType<typeof authClient.getSession>
  >["data"]["user"];

export interface AuthContextType {
  user: AuthUser | null;

  isAuthenticated: boolean;

  isLoading: boolean;

  refreshUser: () => Promise<void>;

  signOut: () => Promise<void>;
}