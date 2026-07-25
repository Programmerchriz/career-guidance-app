import { apiFetch, apiFetchJson } from "@/lib/api";

import type {
  AssessmentApiResponse,
  AssessmentDraftData,
  AssessmentDraftPayload,
  AssessmentQuestion,
  AssessmentQuestionsData,
  AssessmentResponseInput,
  AssessmentResumeData,
  AssessmentSubmissionData,
} from "@/types/assessment";

import type {
  AssessmentDetail,
  AssessmentDetailResponse,
  AssessmentHistoryData,
  AssessmentHistoryResponse,
  AssessmentStatus,
} from "@/types/assessment-history";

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
  payload: AssessmentDraftPayload,
): Promise<AssessmentDraftData> {
  const response = await apiFetch(
    "/assessment/draft",
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );

  const result = (await response.json()) as {
    success: boolean;
    message: string;
    data: AssessmentDraftData;
  };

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

export async function getAssessmentHistory({
  page = 1,
  pageSize = 10,
  status,
  signal,
}: {
  page?: number;
  pageSize?: number;
  status?: AssessmentStatus;
  signal?: AbortSignal;
} = {}): Promise<AssessmentHistoryData> {
  const searchParams =
    new URLSearchParams({
      page: String(page),
      pageSize: String(pageSize),
    });

  if (status) {
    searchParams.set(
      "status",
      status,
    );
  }

  const response =
    await apiFetchJson<AssessmentHistoryResponse>(
      `/assessment/history?${searchParams.toString()}`,
      {
        method: "GET",
        signal,
      },
    );

  return response.data;
}

export async function getAssessmentById(
  assessmentId: string,
  signal?: AbortSignal,
): Promise<AssessmentDetail> {
  const response =
    await apiFetchJson<AssessmentDetailResponse>(
      `/assessment/${encodeURIComponent(
        assessmentId,
      )}`,
      {
        method: "GET",
        signal,
      },
    );

  return response.data;
}