import { useCallback, useEffect, useState } from "react";

import {
  AlertTriangle,
  Bookmark,
  BrainCircuit,
  BriefcaseBusiness,
  ClipboardCheck,
  RefreshCw,
} from "lucide-react";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import DashboardSkeleton from "@/components/dashboard/DashboardSkeleton";
import DashboardStatCard from "@/components/dashboard/DashboardStatCard";
import LatestAssessmentCard from "@/components/dashboard/LatestAssessmentCard";
import RecentAssessments from "@/components/dashboard/RecentAssessments";
import RecentRecommendations from "@/components/dashboard/RecentRecommendations";
import SavedCareerPreview from "@/components/dashboard/SavedCareerPreview";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { getDashboardOverview } from "@/lib/dashboard";

import type { DashboardOverview } from "@/types/dashboard";

export default function Dashboard() {
  const [dashboard, setDashboard] = useState<DashboardOverview | null>(null);

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const loadDashboard = useCallback(
    async (signal?: AbortSignal): Promise<DashboardOverview> => {
      return getDashboardOverview(signal);
    },
    [],
  );

  useEffect(() => {
    const controller = new AbortController();

    loadDashboard(controller.signal)
      .then((data) => {
        if (controller.signal.aborted) {
          return;
        }

        setDashboard(data);
        setError(null);
        setIsLoading(false);
      })
      .catch((caughtError: unknown) => {
        if (controller.signal.aborted || isAbortError(caughtError)) {
          return;
        }

        setDashboard(null);
        setError(getErrorMessage(caughtError));
        setIsLoading(false);
      });

    return () => {
      controller.abort();
    };
  }, [loadDashboard]);

  const handleRetry = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await loadDashboard();

      setDashboard(data);
    } catch (caughtError) {
      setDashboard(null);
      setError(getErrorMessage(caughtError));
    } finally {
      setIsLoading(false);
    }
  }, [loadDashboard]);

  if (isLoading) {
    return (
      <DashboardPageContainer>
        <DashboardSkeleton />
      </DashboardPageContainer>
    );
  }

  if (error || !dashboard) {
    return (
      <DashboardPageContainer>
        <DashboardErrorState
          message={error ?? "Unable to load your dashboard."}
          onRetry={() => {
            void handleRetry();
          }}
        />
      </DashboardPageContainer>
    );
  }

  return (
    <DashboardPageContainer>
      <DashboardHeader
        fullName={dashboard.user.fullName}
        hasCompletedAssessment={dashboard.statistics.completedAssessments > 0}
      />

      <section
        aria-label="User statistics"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <DashboardStatCard
          title="Assessments"
          value={dashboard.statistics.totalAssessments}
          description={`${dashboard.statistics.completedAssessments} completed`}
          icon={ClipboardCheck}
        />

        <DashboardStatCard
          title="Saved careers"
          value={dashboard.statistics.savedCareers}
          description="Career paths saved"
          icon={Bookmark}
        />

        <DashboardStatCard
          title="Recommendations"
          value={dashboard.statistics.recommendationSessions}
          description="Matching sessions"
          icon={BriefcaseBusiness}
        />

        <DashboardStatCard
          title="In progress"
          value={dashboard.statistics.inProgressAssessments}
          description="Assessments to complete"
          icon={BrainCircuit}
        />
      </section>

      <section className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(20rem,0.7fr)]">
        <RecentAssessments assessments={dashboard.recentAssessments} />

        <LatestAssessmentCard assessment={dashboard.latestAssessment} />
      </section>

      <section className="grid items-start gap-6 lg:grid-cols-2">
        <SavedCareerPreview savedCareers={dashboard.savedCareers} />

        <RecentRecommendations
          recommendations={dashboard.recentRecommendations}
        />
      </section>
    </DashboardPageContainer>
  );
}

function DashboardPageContainer({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative min-h-full overflow-hidden px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent"
      />

      <div className="mx-auto max-w-7xl space-y-8">{children}</div>
    </main>
  );
}

function DashboardErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <Card className="mx-auto max-w-xl border-border/60 text-center shadow-lg shadow-foreground/5">
      <CardHeader className="items-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertTriangle className="size-8" />
        </div>

        <CardTitle className="mt-4 text-2xl">Dashboard unavailable</CardTitle>

        <CardDescription className="max-w-md">{message}</CardDescription>
      </CardHeader>

      <CardContent>
        <Button type="button" onClick={onRetry}>
          <RefreshCw data-icon="inline-start" />
          Try again
        </Button>
      </CardContent>
    </Card>
  );
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Unable to load your dashboard.";
}

function isAbortError(error: unknown) {
  return error instanceof DOMException && error.name === "AbortError";
}
