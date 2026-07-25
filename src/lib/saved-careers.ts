import { apiFetchJson } from "@/lib/api";

import type {
  RemoveSavedCareerResponse,
  SavedCareerData,
  SavedCareerResponse,
} from "@/types/saved-career";

export async function getSavedCareers({
  page = 1,
  pageSize = 20,
  signal,
}: {
  page?: number;
  pageSize?: number;
  signal?: AbortSignal;
} = {}): Promise<SavedCareerData> {
  const searchParams =
    new URLSearchParams({
      page: String(page),
      pageSize: String(pageSize),
    });

  const response =
    await apiFetchJson<SavedCareerResponse>(
      `/recommendation/saved?${searchParams.toString()}`,
      {
        method: "GET",
        signal,
      },
    );

  return response.data;
}

export async function removeSavedCareer(
  careerId: string,
): Promise<boolean> {
  const response =
    await apiFetchJson<RemoveSavedCareerResponse>(
      `/recommendation/saved/${encodeURIComponent(
        careerId,
      )}`,
      {
        method: "DELETE",
      },
    );

  return response.data.removed;
}