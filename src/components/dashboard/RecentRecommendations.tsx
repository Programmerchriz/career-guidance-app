import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type {
  DashboardRecommendation,
} from "@/types/dashboard";

interface RecentRecommendationsProps {
  recommendations:
    DashboardRecommendation[];
}

export default function RecentRecommendations({
  recommendations,
}: RecentRecommendationsProps) {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <CardTitle>
          Recent recommendations
        </CardTitle>

        <CardDescription>
          Your latest career matching
          sessions.
        </CardDescription>
      </CardHeader>

      <CardContent>
        {recommendations.length > 0 ? (
          <div className="space-y-4">
            {recommendations.map(
              (recommendation) => (
                <RecommendationRow
                  key={recommendation.id}
                  recommendation={
                    recommendation
                  }
                />
              ),
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-border p-8 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <BriefcaseBusiness className="size-5" />
            </div>

            <p className="mt-4 font-medium">
              No recommendations yet
            </p>

            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Complete an assessment and
              generate your first career
              recommendations.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function RecommendationRow({
  recommendation,
}: {
  recommendation: DashboardRecommendation;
}) {
  const topCareer =
    recommendation.topRecommendation
      ?.career;

  return (
    <div className="rounded-2xl border border-border/60 p-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="truncate font-medium">
              {topCareer?.title ??
                "Career recommendations"}
            </p>

            <RecommendationStatusBadge
              status={
                recommendation.status
              }
            />
          </div>

          <p className="mt-1 text-sm text-muted-foreground">
            {topCareer
              ? `${Math.round(
                  (recommendation
                    .topRecommendation
                    ?.matchScore ?? 0) *
                    100,
                )}% top match`
              : "Recommendation processing"}

            {" · "}

            {formatDate(
              recommendation.completedAt ??
                recommendation.createdAt,
            )}
          </p>
        </div>

          <Link
            to={
              recommendation.status ===
                "COMPLETED"
                ? `/recommendations/${recommendation.assessmentResultId}`
                : `/recommendations/generate?assessmentId=${encodeURIComponent(
                    recommendation.assessmentResultId,
                  )}`
            }
            className={cn(
              buttonVariants({
                variant: "outline",
                size: "sm",
              }),
              "w-full sm:w-auto items-center",
            )}
          >
            <span>View</span>
            <ArrowRight className="size-4" />
          </Link>
      </div>
    </div>
  );
}

function RecommendationStatusBadge({
  status,
}: {
  status: DashboardRecommendation["status"];
}) {
  const styles = {
    COMPLETED:
      "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    FAILED:
      "bg-destructive/10 text-destructive",
    PROCESSING:
      "bg-primary/10 text-primary",
    PENDING:
      "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  };

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium ${styles[status]}`}
    >
      {formatCategory(status)}
    </span>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat(
    "en-US",
    {
      dateStyle: "medium",
    },
  ).format(new Date(value));
}

function formatCategory(value: string) {
  return (
    value.charAt(0) +
    value.slice(1).toLowerCase()
  );
}