import { useCallback, useEffect, useMemo, useState } from "react";

import { Link, Navigate, useParams } from "react-router-dom";

import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  BrainCircuit,
  BriefcaseBusiness,
  LoaderCircle,
  RefreshCw,
  Target,
} from "lucide-react";

import { motion } from "framer-motion";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import RecommendationCard from "@/components/recommendation/RecommendationCard";

import RecommendationHistoryList from "@/components/recommendation/RecommendationHistoryList";

import {
  getRecommendation,
  getRecommendationHistory,
  getSavedCareers,
  removeSavedCareer,
  saveCareer,
} from "@/lib/recommendation";

import type {
  CareerRecommendation,
  RecommendationBatch,
  RecommendationHistoryData,
} from "@/types/recommendation";

interface DashboardData {
  batch: RecommendationBatch;
  history: RecommendationHistoryData;
  savedCareerIds: Set<string>;
  savedCareerTotal: number;
}

export default function RecommendationReady() {
  const { assessmentId } = useParams();
  const normalizedAssessmentId = assessmentId?.trim() ?? "";
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [savingCareerIds, setSavingCareerIds] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [normalizedAssessmentId]);

  const loadDashboardData = useCallback(
    async (signal?: AbortSignal): Promise<DashboardData> => {
      const [
        batch,
        history,
        savedCareers,
      ] = await Promise.all([
        getRecommendation(
          normalizedAssessmentId,
          signal,
        ),
        getRecommendationHistory(
          {
            page: 1,
            pageSize: 6,
          },
          signal,
        ),
        getSavedCareers(
          {
            page: 1,
            pageSize: 50,
          },
          signal,
        ),
      ]);

      return {
        batch,
        history,
        savedCareerIds: new Set(
          savedCareers.savedCareers.map(
            (savedCareer) =>
              savedCareer.careerId,
          ),
        ),
        savedCareerTotal:
          savedCareers.pagination.total,
      };
    },
    [normalizedAssessmentId],
  );

  useEffect(() => {
    if (!normalizedAssessmentId) {
      return;
    }

    const controller =
      new AbortController();

    loadDashboardData(controller.signal)
      .then((data) => {
        if (controller.signal.aborted) {
          return;
        }

        setDashboardData(data);
        setError(null);
        setIsLoading(false);
      })
      .catch((caughtError: unknown) => {
        if (
          controller.signal.aborted ||
          isAbortError(caughtError)
        ) {
          return;
        }

        setDashboardData(null);
        setError(
          getErrorMessage(caughtError),
        );
        setIsLoading(false);
      });

    return () => {
      controller.abort();
    };
  }, [
    loadDashboardData,
    normalizedAssessmentId,
  ]);

  const handleRetry = useCallback(
    async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data =
          await loadDashboardData();

        setDashboardData(data);
      } catch (caughtError) {
        setDashboardData(null);
        setError(
          getErrorMessage(caughtError),
        );
      } finally {
        setIsLoading(false);
      }
    },
    [loadDashboardData],
  );

  const handleToggleSaved = useCallback(
    async (recommendation: CareerRecommendation) => {
      if (!dashboardData) {
        return;
      }

      const careerId = recommendation.careerId;

      const wasSaved = dashboardData.savedCareerIds.has(careerId);

      setSaveError(null);

      setSavingCareerIds((currentIds) => {
        const nextIds = new Set(currentIds);

        nextIds.add(careerId);

        return nextIds;
      });

      setDashboardData((currentData) => {
        if (!currentData) {
          return currentData;
        }

        const nextSavedIds = new Set(currentData.savedCareerIds);

        if (wasSaved) {
          nextSavedIds.delete(careerId);
        } else {
          nextSavedIds.add(careerId);
        }

        return {
          ...currentData,
          savedCareerIds: nextSavedIds,
          savedCareerTotal: currentData.savedCareerTotal + (wasSaved ? -1 : 1),
        };
      });

      try {
        if (wasSaved) {
          await removeSavedCareer(careerId);
        } else {
          await saveCareer(careerId);
        }
      } catch (caughtError) {
        setDashboardData((currentData) => {
          if (!currentData) {
            return currentData;
          }

          const nextSavedIds = new Set(currentData.savedCareerIds);

          if (wasSaved) {
            nextSavedIds.add(careerId);
          } else {
            nextSavedIds.delete(careerId);
          }

          return {
            ...currentData,
            savedCareerIds: nextSavedIds,
            savedCareerTotal:
              currentData.savedCareerTotal + (wasSaved ? 1 : -1),
          };
        });

        setSaveError(getErrorMessage(caughtError));
      } finally {
        setSavingCareerIds((currentIds) => {
          const nextIds = new Set(currentIds);

          nextIds.delete(careerId);

          return nextIds;
        });
      }
    },
    [dashboardData],
  );

  const batch = dashboardData?.batch;

  const recommendations = useMemo(() => batch?.recommendations ?? [], [batch]);

  if (!normalizedAssessmentId) {
    return <Navigate to="/onboarding/assessment" replace />;
  }

  if (
    batch?.status === "PENDING" ||
    batch?.status === "PROCESSING" ||
    batch?.status === "FAILED"
  ) {
    return (
      <Navigate
        to={`/recommendations/generate?assessmentId=${encodeURIComponent(
          normalizedAssessmentId,
        )}`}
        replace
      />
    );
  }

  if (isLoading) {
    return <RecommendationLoadingState />;
  }

  if (error || !dashboardData) {
    return (
      <RecommendationErrorState
        message={error || "Unable to load your recommendations."}
        onRetry={() => {
          void handleRetry();
        }}
      />
    );
  }

  return (
    <section className="relative overflow-hidden px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-gradient-to-b from-primary/10 via-primary/5 to-transparent"
      />

      <div className="mx-auto max-w-7xl space-y-8">
        <DashboardHeader
          batch={dashboardData.batch}
          savedCareerTotal={dashboardData.savedCareerTotal}
        />

        {saveError ? (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            <AlertTriangle className="mt-0.5 size-4 shrink-0" />

            <p>{saveError}</p>
          </div>
        ) : null}

        {recommendations.length > 0 ? (
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
            <div className="space-y-6">
              <div>
                <h2 className="font-heading text-2xl font-semibold">
                  Your career matches
                </h2>

                <p className="mt-1 text-muted-foreground">
                  Explore why each career aligns with your assessment results.
                </p>
              </div>

              <div className="space-y-6">
                {recommendations.map((recommendation) => (
                  <RecommendationCard
                    key={recommendation.id}
                    recommendation={recommendation}
                    isSaved={dashboardData.savedCareerIds.has(
                      recommendation.careerId,
                    )}
                    isSaving={savingCareerIds.has(recommendation.careerId)}
                    onToggleSaved={handleToggleSaved}
                  />
                ))}
              </div>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-24">
              <RecommendationSummary
                batch={dashboardData.batch}
                savedCareerTotal={dashboardData.savedCareerTotal}
              />

              <RecommendationHistoryList
                batches={dashboardData.history.batches}
                currentAssessmentId={normalizedAssessmentId}
              />
            </aside>
          </div>
        ) : (
          <EmptyRecommendationState />
        )}
      </div>
    </section>
  );
}

function DashboardHeader({
  batch,
  savedCareerTotal,
}: {
  batch: RecommendationBatch;
  savedCareerTotal: number;
}) {
  const topRecommendation = batch.recommendations[0];

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 12,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="grid gap-5 rounded-4xl border border-border/60 bg-card p-6 shadow-lg shadow-foreground/5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center"
    >
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
          {/* <Sparkles className="size-4" /> */}
          Recommendations ready
        </div>

        <div>
          <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Your career recommendation dashboard
          </h1>

          <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
            Your assessment has been matched against available career profiles.
            Review your strongest matches, required skills, education paths,
            salary information, and career outlook.
          </p>
        </div>

        {topRecommendation ? (
          <div className="flex flex-wrap gap-3 text-sm">
            <span className="rounded-full border border-border bg-muted/40 px-3 py-1.5">
              Top match: <strong>{topRecommendation.career.title}</strong>
            </span>

            <span className="rounded-full border border-border bg-muted/40 px-3 py-1.5">
              {batch.recommendations.length} matches generated
            </span>

            <span className="rounded-full border border-border bg-muted/40 px-3 py-1.5">
              {savedCareerTotal} saved
            </span>
          </div>
        ) : null}
      </div>

      <Button variant="outline" size="lg" className="w-full lg:w-auto">
        <Link to="/onboarding/assessment" className="flex gap-3 items-center">
          <ArrowLeft data-icon="inline-start" />
          Retake assessment
        </Link>
      </Button>
    </motion.div>
  );
}

function RecommendationSummary({
  batch,
  savedCareerTotal,
}: {
  batch: RecommendationBatch;
  savedCareerTotal: number;
}) {
  const topRecommendation = batch.recommendations[0];

  const topMatchPercentage = topRecommendation
    ? Math.round(topRecommendation.matchScore * 100)
    : 0;

  return (
    <Card className="border border-border/60 shadow-lg shadow-foreground/5">
      <CardHeader>
        <CardTitle>Results summary</CardTitle>

        <CardDescription>
          A quick overview of this recommendation session.
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
        <SummaryItem
          icon={Target}
          label="Top match"
          value={`${topMatchPercentage}%`}
        />

        <SummaryItem
          icon={BriefcaseBusiness}
          label="Career matches"
          value={String(batch.recommendations.length)}
        />

        <SummaryItem
          icon={Bookmark}
          label="Saved careers"
          value={String(savedCareerTotal)}
        />

        <div className="rounded-2xl border border-border/60 bg-muted/30 p-4 sm:col-span-3 lg:col-span-1">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Generated
          </p>

          <p className="mt-1 font-medium">
            {formatDate(batch.completedAt || batch.createdAt)}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

function SummaryItem({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{
    className?: string;
  }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-muted/30 p-4">
      <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Icon className="size-5" />
      </div>

      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </p>

        <p className="font-heading text-xl font-semibold">{value}</p>
      </div>
    </div>
  );
}

function RecommendationLoadingState() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <Card className="mx-auto max-w-xl border border-border/60 text-center shadow-lg shadow-foreground/5">
        <CardHeader className="items-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <LoaderCircle className="size-8 animate-spin" />
          </div>

          <CardTitle className="mt-4 text-2xl">
            Loading your recommendations
          </CardTitle>

          <CardDescription>
            Retrieving your career matches, saved careers, and recommendation
            history.
          </CardDescription>
        </CardHeader>
      </Card>
    </section>
  );
}

function RecommendationErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <Card className="mx-auto max-w-xl border border-border/60 text-center shadow-lg shadow-foreground/5">
        <CardHeader className="items-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <AlertTriangle className="size-8" />
          </div>

          <CardTitle className="mt-4 text-2xl">
            Recommendation unavailable
          </CardTitle>

          <CardDescription className="max-w-md">{message}</CardDescription>
        </CardHeader>

        <CardContent className="flex justify-center gap-3">
          <Button type="button" onClick={onRetry}>
            <RefreshCw data-icon="inline-start" />
            Try again
          </Button>

          <Button variant="outline">
            <Link to="/onboarding/assessment" className="flex items-center">
              Assessment
            </Link>
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}

function EmptyRecommendationState() {
  return (
    <Card className="border border-dashed border-border text-center">
      <CardHeader className="items-center py-10">
        <div className="flex size-16 items-center justify-center rounded-full bg-muted text-muted-foreground">
          <BrainCircuit className="size-8" />
        </div>

        <CardTitle className="mt-3 text-2xl">No career matches found</CardTitle>

        <CardDescription className="max-w-md">
          This recommendation session was completed, but it does not contain
          career matches.
        </CardDescription>
      </CardHeader>

      <CardContent className="pb-10">
        <Button>
          <Link to="/onboarding/assessment" className="flex items-center">
            Retake assessment
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Unable to load your recommendations.";
}

function isAbortError(error: unknown) {
  return error instanceof DOMException && error.name === "AbortError";
}
