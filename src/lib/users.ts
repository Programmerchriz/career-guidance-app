import { apiFetchJson } from "@/lib/api";

import type {
  UpdateProfileInput,
  UserProfile,
  UserProfileResponse,
} from "@/types/user";

export async function getCurrentUser(
  signal?: AbortSignal,
): Promise<UserProfile> {
  const response =
    await apiFetchJson<UserProfileResponse>(
      "/users/me",
      {
        method: "GET",
        signal,
      },
    );

  return response.data;
}

export async function updateCurrentUser(
  input: UpdateProfileInput,
): Promise<UserProfile> {
  const response =
    await apiFetchJson<UserProfileResponse>(
      "/users/me",
      {
        method: "PATCH",
        body: JSON.stringify(input),
      },
    );

  return response.data;
}