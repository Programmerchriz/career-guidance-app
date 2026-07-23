import { apiFetch } from "@/lib/api";

import type {
  AssessmentApiResponse,
  AssessmentDraftData,
  AssessmentQuestion,
  AssessmentQuestionsData,
  AssessmentResponseInput,
  AssessmentResumeData,
  AssessmentSubmissionData,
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

export async function resumeAssessment(
  signal?: AbortSignal,
): Promise<AssessmentResumeData | null> {
  const response = await apiFetch(
    "/assessment/resume",
    {
      method: "GET",
      signal,
    },
  );

  const result =
    (await response.json()) as AssessmentApiResponse<AssessmentResumeData | null>;

  if (!response.ok || !result.success) {
    throw new Error(
      result.message ||
        "Unable to resume assessment.",
    );
  }

  return result.data;
}

export async function saveAssessmentDraft(
  responses: AssessmentResponseInput[],
  currentQuestionIndex: number,
): Promise<AssessmentDraftData> {
  const response = await apiFetch(
    "/assessment/draft",
    {
      method: "PATCH",
      body: JSON.stringify({
        responses,
        currentQuestionIndex,
      }),
    },
  );

  const result =
    (await response.json()) as AssessmentApiResponse<AssessmentDraftData>;

  if (!response.ok || !result.success) {
    throw new Error(
      result.message ||
        "Unable to save assessment progress.",
    );
  }

  return result.data;
}

export async function submitAssessment(
  responses: AssessmentResponseInput[],
): Promise<AssessmentSubmissionData> {
  const response = await apiFetch(
    "/assessment/submit",
    {
      method: "POST",
      body: JSON.stringify({
        responses,
      }),
    },
  );

  const result =
    (await response.json()) as AssessmentApiResponse<AssessmentSubmissionData>;

  if (!response.ok || !result.success) {
    throw new Error(
      result.message ||
        "Unable to submit assessment.",
    );
  }

  return result.data;
}