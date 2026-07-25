import { useCallback, useEffect, useState } from "react";

import { Link } from "react-router-dom";

import {
  ArrowRight,
  ClipboardList,
  RefreshCw,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { cn } from "@/lib/utils";

import { getAssessmentHistory } from "@/lib/assessment";

import type {
  AssessmentHistoryData,
  AssessmentHistoryItem,
  AssessmentStatus,
} from "@/types/assessment-history";

const PAGE_SIZE = 10;

export default function AssessmentHistory() {
  const [history, setHistory] = useState<AssessmentHistoryData | null>(null);

  const [page, setPage] = useState(1);

  const [status, setStatus] = useState<AssessmentStatus | undefined>();

  const [isLoading, setIsLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const loadHistory = useCallback(
    async (signal?: AbortSignal) =>
      getAssessmentHistory({
        page,
        pageSize: PAGE_SIZE,
        status,
        signal,
      }),
    [page, status],
  );

  useEffect(() => {
    const controller = new AbortController();

    loadHistory(controller.signal)
      .then((data) => {
        if (controller.signal.aborted) {
          return;
        }

        setHistory(data);
        setError(null);
        setIsLoading(false);
      })
      .catch((caughtError) => {
        if (controller.signal.aborted || isAbortError(caughtError)) {
          return;
        }

        setHistory(null);
        setError(getErrorMessage(caughtError));
        setIsLoading(false);
      });

    return () => controller.abort();
  }, [loadHistory]);

  const handleFilterChange = (nextStatus: AssessmentStatus | undefined) => {
    setIsLoading(true);
    setStatus(nextStatus);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    setIsLoading(true);
    setPage(nextPage);
  };

  const handleRetry = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const data = await loadHistory();

      setHistory(data);
    } catch (caughtError) {
      setError(getErrorMessage(caughtError));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-full px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-medium text-primary">
              Assessment history
            </p>

            <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Previous assessments
            </h1>

            <p className="mt-3 max-w-2xl text-muted-foreground">
              Review completed results, resume unfinished assessments, and
              return to previous career recommendations.
            </p>
          </div>

          <Link to="/onboarding/assessment" className={buttonVariants()}>
            New assessment
            <ArrowRight className="size-4" />
          </Link>
        </header>

        <div className="flex flex-wrap gap-2">
          <FilterButton
            active={!status}
            onClick={() => handleFilterChange(undefined)}
          >
            All
          </FilterButton>

          <FilterButton
            active={status === "COMPLETED"}
            onClick={() => handleFilterChange("COMPLETED")}
          >
            Completed
          </FilterButton>

          <FilterButton
            active={status === "IN_PROGRESS"}
            onClick={() => handleFilterChange("IN_PROGRESS")}
          >
            In progress
          </FilterButton>
        </div>

        {isLoading ? (
          <HistorySkeleton />
        ) : error ? (
          <ErrorState
            message={error}
            onRetry={() => {
              void handleRetry();
            }}
          />
        ) : !history || history.assessments.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <div className="space-y-4">
              {history.assessments.map((assessment) => (
                <AssessmentCard
                  key={assessment.assessmentId}
                  assessment={assessment}
                />
              ))}
            </div>

            {history.pagination.totalPages > 1 ? (
              <div className="flex items-center justify-between gap-4">
                <Button
                  type="button"
                  variant="outline"
                  disabled={page <= 1}
                  onClick={() => handlePageChange(page - 1)}
                >
                  Previous
                </Button>

                <p className="text-sm text-muted-foreground">
                  Page {page} of {history.pagination.totalPages}
                </p>

                <Button
                  type="button"
                  variant="outline"
                  disabled={page >= history.pagination.totalPages}
                  onClick={() => handlePageChange(page + 1)}
                >
                  Next
                </Button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </main>
  );
}

function AssessmentCard({ assessment }: { assessment: AssessmentHistoryItem }) {
  const isCompleted = assessment.status === "COMPLETED";

  const topScore = assessment.scores[0];

  const destination = isCompleted
    ? assessment.recommendation
      ? `/recommendations/${assessment.assessmentId}`
      : `/recommendations/generate?assessmentId=${encodeURIComponent(
          assessment.assessmentId,
        )}`
    : "/onboarding/assessment";

  return (
    <Card className="border-border/60 shadow-sm">
      <CardContent className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-heading text-lg font-semibold">
              {topScore
                ? `${formatCategory(topScore.category)} assessment`
                : "Career assessment"}
            </h2>

            <span
              className={cn(
                "rounded-full px-2.5 py-1 text-xs font-medium",

                isCompleted
                  ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
                  : "bg-amber-500/10 text-amber-700 dark:text-amber-400",
              )}
            >
              {isCompleted ? "Completed" : "In progress"}
            </span>
          </div>

          <p className="mt-2 text-sm text-muted-foreground">
            Updated {formatDate(assessment.updatedAt)}
            {" · "}
            {assessment.responseCount} responses
          </p>

          {assessment.summary ? (
            <p className="mt-3 line-clamp-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {assessment.summary}
            </p>
          ) : null}
        </div>

        <Link
          to={destination}
          className={cn(
            buttonVariants({
              variant: "outline",
            }),
            "w-full shrink-0 sm:w-auto",
          )}
        >
          {isCompleted
            ? assessment.recommendation
              ? "View recommendations"
              : "Generate recommendations"
            : "Resume assessment"}

          <ArrowRight className="size-4" />
        </Link>
      </CardContent>
    </Card>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Button
      type="button"
      size="sm"
      variant={active ? "default" : "outline"}
      onClick={onClick}
    >
      {children}
    </Button>
  );
}

function EmptyState() {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center px-6 py-16 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <ClipboardList className="size-6" />
        </div>

        <h2 className="mt-5 font-heading text-xl font-semibold">
          No assessments found
        </h2>

        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Start a career assessment to discover career paths that match your
          interests.
        </p>

        <Link
          to="/onboarding/assessment"
          className={cn(buttonVariants(), "mt-6")}
        >
          Start assessment
        </Link>
      </CardContent>
    </Card>
  );
}

function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry: () => void;
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Unable to load assessments</CardTitle>

        <CardDescription>{message}</CardDescription>
      </CardHeader>

      <CardContent>
        <Button type="button" onClick={onRetry}>
          <RefreshCw className="size-4" />
          Try again
        </Button>
      </CardContent>
    </Card>
  );
}

function HistorySkeleton() {
  return (
    <div className="space-y-4">
      {Array.from({
        length: 4,
      }).map((_, index) => (
        <Skeleton key={index} className="h-40 rounded-3xl" />
      ))}
    </div>
  );
}

function formatCategory(value: string) {
  return value.charAt(0) + value.slice(1).toLowerCase();
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
  }).format(new Date(value));
}

function getErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Unable to load assessment history.";
}

function isAbortError(error: unknown) {
  return error instanceof DOMException && error.name === "AbortError";
}
