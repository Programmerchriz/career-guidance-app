import {
  ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { authClient } from "@/lib/auth";
import { apiFetch } from "@/lib/api";
import type { AuthUser } from "@/types/auth";

import { AuthContext } from "./AuthContext";

interface Props {
  children: ReactNode;
}

export default function AuthProvider({
  children,
}: Props) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshUser = useCallback(async () => {
    try {
      const result =
        await authClient.getSession();

      const currentUser =
        result?.data?.user ?? null;

      setUser(currentUser);
    } catch (error) {
      console.error(error);

      setUser(null);
    }
  }, []);

  const signOut = useCallback(async () => {
    setIsLoading(true);

    try {
      await authClient.signOut();
    } finally {
      setUser(null);
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadUser() {
      try {
        const result = await authClient.getSession();
        const currentUser = result?.data?.user ?? null;

        if (cancelled) return;
        setUser(currentUser);

        if (currentUser) {
          await apiFetch("/users/sync", {
            method: "POST",
          });
        }

      } catch (error) {
        console.error(error);

        if (!cancelled) {
          setUser(null);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    loadUser();

    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(
    () => ({
      user,
      isLoading,
      isAuthenticated: !!user,
      refreshUser,
      signOut,
    }),
    [
      user,
      isLoading,
      refreshUser,
      signOut,
    ],
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}