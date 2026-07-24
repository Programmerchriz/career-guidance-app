import { apiFetchJson } from "@/lib/api";

import type {
  DashboardOverview,
  DashboardOverviewResponse,
} from "@/types/dashboard";

export async function getDashboardOverview(
  signal?: AbortSignal,
): Promise<DashboardOverview> {
  const response =
    await apiFetchJson<DashboardOverviewResponse>(
      "/dashboard/overview",
      {
        method: "GET",
        signal,
      },
    );

  return response.data;
}