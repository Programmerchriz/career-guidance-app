import { Link } from "react-router-dom";
import { ArrowRight, BrainCircuit, CircleCheck, Clock3 } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { DashboardAssessment } from "@/types/dashboard";

interface LatestAssessmentCardProps {
  assessment: DashboardAssessment | null;
}

export default function LatestAssessmentCard({
  assessment,
}: LatestAssessmentCardProps) {
  if (!assessment) {
    return (
      <Card className="border-border/60 shadow-sm">
        <CardHeader>
          <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <BrainCircuit className="size-5" />
          </div>

          <CardTitle className="mt-3">Start your career assessment</CardTitle>

          <CardDescription>
            Complete the RIASEC assessment to receive personalized career
            recommendations.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Link
            to="/onboarding/assessment"
            className={buttonVariants()}
          >
            Start assessment
            <ArrowRight className="size-4" />
          </Link>
        </CardContent>
      </Card>
    );
  }

  const isCompleted = assessment.status === "COMPLETED";

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <CardTitle>Latest assessment</CardTitle>

            <CardDescription className="mt-1">
              Updated {formatDate(assessment.updatedAt)}
            </CardDescription>
          </div>

          <span
            className={
              isCompleted
                ? "inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400"
                : "inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-700 dark:text-amber-400"
            }
          >
            {isCompleted ? (
              <CircleCheck className="size-3.5" />
            ) : (
              <Clock3 className="size-3.5" />
            )}

            {isCompleted ? "Completed" : "In progress"}
          </span>
        </div>
      </CardHeader>

      <CardContent className="space-y-5">
        {assessment.topCategory ? (
          <div className="rounded-2xl border border-border/60 bg-muted/30 p-4">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Strongest interest area
            </p>

            <div className="mt-2 flex items-end justify-between gap-4">
              <p className="font-heading text-xl font-semibold">
                {formatCategory(assessment.topCategory.category)}
              </p>

              <p className="text-lg font-semibold text-primary">
                {assessment.topCategory.percentage}%
              </p>
            </div>
          </div>
        ) : null}

        {assessment.summary ? (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {assessment.summary}
          </p>
        ) : null}

        <Link
          to={
            isCompleted
              ? assessment.recommendation
                ? `/recommendations/${assessment.id}`
                : `/recommendations/generate?assessmentId=${encodeURIComponent(
                    assessment.id,
                  )}`
              : "/onboarding/assessment"
          }
          className={buttonVariants({
            size: "lg",
          })}
        >
          {isCompleted
            ? assessment.recommendation
              ? "View recommendations"
              : "Generate recommendations"
            : "Resume assessment"}

          <ArrowRight data-icon="inline-end" />
        </Link>
      </CardContent>
    </Card>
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
