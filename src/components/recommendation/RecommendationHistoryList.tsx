import { Link } from "react-router-dom";
import {
  AlertTriangle,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock3,
  History,
  LoaderCircle,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { RecommendationBatch } from "@/types/recommendation";

interface RecommendationHistoryListProps {
  batches: RecommendationBatch[];
  currentAssessmentId: string;
}

export default function RecommendationHistoryList({
  batches,
  currentAssessmentId,
}: RecommendationHistoryListProps) {
  return (
    <Card className="border border-border/60 shadow-lg shadow-foreground/5">
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <History className="size-5" />
          </div>

          <div>
            <CardTitle>Recommendation history</CardTitle>

            <CardDescription>
              Review recommendations from previous assessments.
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {batches.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border px-4 py-8 text-center">
            <p className="font-medium">No recommendation history yet</p>

            <p className="mt-1 text-sm text-muted-foreground">
              Completed recommendation sessions will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {batches.map((batch) => (
              <HistoryItem
                key={batch.id}
                batch={batch}
                isCurrent={batch.assessmentResultId === currentAssessmentId}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function HistoryItem({
  batch,
  isCurrent,
}: {
  batch: RecommendationBatch;
  isCurrent: boolean;
}) {
  const topCareer = batch.recommendations[0]?.career.title;

  const content = (
    <>
      <div className="flex min-w-0 items-start gap-3">
        <StatusIcon status={batch.status} />

        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="truncate font-medium">
              {topCareer || getFallbackTitle(batch.status)}
            </p>

            {isCurrent ? (
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[0.7rem] font-medium text-primary">
                Current
              </span>
            ) : null}
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <CalendarDays className="size-3.5" />
              {formatDate(batch.createdAt)}
            </span>

            <span>
              {batch.recommendations.length} career
              {batch.recommendations.length === 1 ? "" : "s"}
            </span>

            <span>{formatStatus(batch.status)}</span>
          </div>
        </div>
      </div>

      {batch.status === "COMPLETED" ? (
        <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
      ) : null}
    </>
  );

  const className =
    "flex items-center justify-between gap-4 rounded-2xl border border-border/60 px-4 py-3 transition-colors";

  if (batch.status !== "COMPLETED") {
    return <div className={`${className} bg-muted/20`}>{content}</div>;
  }

  return (
    <Link
      to={`/recommendations/${encodeURIComponent(batch.assessmentResultId)}`}
      className={`${className} hover:bg-muted/50`}
    >
      {content}
    </Link>
  );
}

function StatusIcon({ status }: { status: RecommendationBatch["status"] }) {
  const commonClassName = "mt-0.5 size-5 shrink-0";

  if (status === "COMPLETED") {
    return (
      <CheckCircle2
        className={`${commonClassName} text-[var(--color-success)]`}
      />
    );
  }

  if (status === "FAILED") {
    return <AlertTriangle className={`${commonClassName} text-destructive`} />;
  }

  if (status === "PROCESSING") {
    return (
      <LoaderCircle
        className={`${commonClassName} animate-spin text-primary`}
      />
    );
  }

  return <Clock3 className={`${commonClassName} text-muted-foreground`} />;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
  }).format(new Date(value));
}

function formatStatus(status: RecommendationBatch["status"]) {
  return status.charAt(0) + status.slice(1).toLowerCase();
}

function getFallbackTitle(status: RecommendationBatch["status"]) {
  if (status === "FAILED") {
    return "Generation failed";
  }

  if (status === "PROCESSING") {
    return "Generation in progress";
  }

  return "Recommendation session";
}
