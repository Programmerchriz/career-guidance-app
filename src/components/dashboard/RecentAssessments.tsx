import { Link } from "react-router-dom";
import { ArrowRight, ClipboardList } from "lucide-react";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { DashboardAssessment } from "@/types/dashboard";

interface RecentAssessmentsProps {
  assessments: DashboardAssessment[];
}

export default function RecentAssessments({
  assessments,
}: RecentAssessmentsProps) {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <div>
            <CardTitle>Recent assessments</CardTitle>

            <CardDescription>Your latest assessment activity.</CardDescription>
          </div>

          <Link
            to="/assessments"
            className={buttonVariants({
              variant: "ghost",
              size: "sm",
            })}
          >
            View all
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </CardHeader>

      <CardContent>
        {assessments.length > 0 ? (
          <div className="divide-y divide-border/60">
            {assessments.map((assessment) => (
              <AssessmentRow key={assessment.id} assessment={assessment} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-border p-8 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <ClipboardList className="size-5" />
            </div>

            <p className="mt-4 font-medium">No assessments yet</p>

            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Complete your first assessment to begin receiving personalized
              recommendations.
            </p>

            <Link
              to="/onboarding/assessment"
              className={cn(
                buttonVariants(),
                "mt-5",
              )}
            >
              Start assessment
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function AssessmentRow({ assessment }: { assessment: DashboardAssessment }) {
  const isCompleted = assessment.status === "COMPLETED";

  const destination = isCompleted
    ? assessment.recommendation
      ? `/recommendations/${assessment.id}`
      : `/recommendations/generate?assessmentId=${encodeURIComponent(
          assessment.id,
        )}`
    : "/onboarding/assessment";

  return (
    <div className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-medium">
            {assessment.topCategory
              ? `${formatCategory(assessment.topCategory.category)} profile`
              : "Career assessment"}
          </p>

          <span
            className={
              isCompleted
                ? "rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400"
                : "rounded-full bg-amber-500/10 px-2.5 py-1 text-xs font-medium text-amber-700 dark:text-amber-400"
            }
          >
            {isCompleted ? "Completed" : "In progress"}
          </span>
        </div>

        <p className="mt-1 text-sm text-muted-foreground">
          Updated {formatDate(assessment.updatedAt)}
        </p>
      </div>

        <Link
          to={destination}
          className={cn(
            buttonVariants({
              variant: "outline",
              size: "sm",
            }),
            "w-full sm:w-auto",
          )}
        >
          {isCompleted
            ? "View result"
            : "Resume"}
        </Link>
    </div>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
  }).format(new Date(value));
}

function formatCategory(value: string) {
  return value.charAt(0) + value.slice(1).toLowerCase();
}
