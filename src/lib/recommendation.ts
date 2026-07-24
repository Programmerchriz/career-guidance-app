import { apiFetch } from "@/lib/api";

import type {
  GenerateRecommendationData,
  GenerateRecommendationPayload,
  RecommendationApiResponse,
  RecommendationBatch,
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

async function parseRecommendationResponse<T>(
  response: Response,
  fallbackMessage: string,
): Promise<T> {
  const result =
    (await response.json()) as RecommendationApiResponse<T>;

  if (!response.ok || !result.success) {
    throw new RecommendationApiError(
      result.message || fallbackMessage,
      response.status,
    );
  }

  return result.data;
}

