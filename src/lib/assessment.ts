import { apiFetch } from "@/lib/api";

import type {
  AssessmentApiResponse,
  AssessmentQuestion,
  AssessmentQuestionsData,
} from "@/types/assessment";

export async function getAssessmentQuestions(
  signal?: AbortSignal,
): Promise<AssessmentQuestion[]> {
  const response = await apiFetch(
    "/assessment/questions",
    {
      method: "GET",
      signal,
    },
  );

  const result =
    (await response.json()) as AssessmentApiResponse<AssessmentQuestionsData>;

  if (!response.ok || !result.success) {
    throw new Error(
      result.message ||
        "Unable to retrieve assessment questions.",
    );
  }

  return result.data.questions;
}