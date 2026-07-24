import { apiFetch } from "@/lib/api";

import type {
  GenerateRecommendationData,
  GenerateRecommendationPayload,
  RecommendationApiResponse,
  RecommendationBatch,
  RecommendationHistoryData,
  RemoveSavedCareerData,
  SavedCareer,
  SavedCareerListData,
} from "@/types/recommendation";

import { RecommendationApiError } from "@/types/recommendation";

export async function generateRecommendation(
  payload: GenerateRecommendationPayload,
  signal?: AbortSignal,
): Promise<GenerateRecommendationData> {
  const response = await apiFetch(
    "/recommendation/generate",
    {
      method: "POST",
      signal,
      body: JSON.stringify(payload),
    },
  );

  return parseRecommendationResponse<GenerateRecommendationData>(
    response,
    "Unable to generate recommendations.",
  );
}

export async function getRecommendation(
  assessmentId: string,
  signal?: AbortSignal,
): Promise<RecommendationBatch> {
  const response = await apiFetch(
    `/recommendation/${encodeURIComponent(assessmentId)}`,
    {
      method: "GET",
      signal,
    },
  );

  return parseRecommendationResponse<RecommendationBatch>(
    response,
    "Unable to retrieve recommendation.",
  );
}

export async function retryRecommendation(
  assessmentId: string,
  signal?: AbortSignal,
): Promise<GenerateRecommendationData> {
  const response = await apiFetch(
    `/recommendation/${encodeURIComponent(assessmentId)}/retry`,
    {
      method: "POST",
      signal,
    },
  );

  return parseRecommendationResponse<GenerateRecommendationData>(
    response,
    "Unable to retry recommendation generation.",
  );
}

export async function getRecommendationHistory(
  {
    page = 1,
    pageSize = 10,
  }: {
    page?: number;
    pageSize?: number;
  } = {},
  signal?: AbortSignal,
): Promise<RecommendationHistoryData> {
  const searchParams = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
  });

  const response = await apiFetch(
    `/recommendation/history?${searchParams.toString()}`,
    {
      method: "GET",
      signal,
    },
  );

  return parseRecommendationResponse<RecommendationHistoryData>(
    response,
    "Unable to retrieve recommendation history.",
  );
}

export async function getSavedCareers(
  {
    page = 1,
    pageSize = 50,
  }: {
    page?: number;
    pageSize?: number;
  } = {},
  signal?: AbortSignal,
): Promise<SavedCareerListData> {
  const searchParams = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
  });

  const response = await apiFetch(
    `/recommendation/saved?${searchParams.toString()}`,
    {
      method: "GET",
      signal,
    },
  );

  return parseRecommendationResponse<SavedCareerListData>(
    response,
    "Unable to retrieve saved careers.",
  );
}

export async function saveCareer(
  careerId: string,
): Promise<SavedCareer> {
  const response = await apiFetch(
    `/recommendation/saved/${encodeURIComponent(careerId)}`,
    {
      method: "POST",
    },
  );

  return parseRecommendationResponse<SavedCareer>(
    response,
    "Unable to save career.",
  );
}

export async function removeSavedCareer(
  careerId: string,
): Promise<RemoveSavedCareerData> {
  const response = await apiFetch(
    `/recommendation/saved/${encodeURIComponent(careerId)}`,
    {
      method: "DELETE",
    },
  );

  return parseRecommendationResponse<RemoveSavedCareerData>(
    response,
    "Unable to remove saved career.",
  );
}

async function parseRecommendationResponse<T>(
  response: Response,
  fallbackMessage: string,
): Promise<T> {
  let result: RecommendationApiResponse<T>;

  try {
    result =
      (await response.json()) as RecommendationApiResponse<T>;
  } catch {
    throw new RecommendationApiError(
      fallbackMessage,
      response.status,
    );
  }

  if (!response.ok || !result.success) {
    throw new RecommendationApiError(
      result.message || fallbackMessage,
      response.status,
    );
  }

  return result.data;
}