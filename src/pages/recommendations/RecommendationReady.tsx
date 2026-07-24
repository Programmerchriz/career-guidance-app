import { useEffect, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  LoaderCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getRecommendation } from "@/lib/recommendation";
import type { RecommendationBatch } from "@/types/recommendation";

export default function RecommendationReady() {
  const { assessmentId } = useParams();
  const [batch, setBatch] = useState<RecommendationBatch | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const normalizedAssessmentId =
    assessmentId?.trim();

  useEffect(() => {
    if (!normalizedAssessmentId) {
      return;
    }

    const controller = new AbortController();

    async function loadRecommendation() {
      try {
        setError(null);

        const recommendation = await getRecommendation(
          normalizedAssessmentId ?? "",
          controller.signal,
        );

        if (controller.signal.aborted) {
          return;
        }

        setBatch(recommendation);
      } catch (caughtError) {
        if (
          caughtError instanceof DOMException &&
          caughtError.name === "AbortError"
        ) {
          return;
        }

        setError(
          caughtError instanceof Error
            ? caughtError.message
            : "Unable to load recommendation.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadRecommendation();

    return () => {
      controller.abort();
    };
  }, [normalizedAssessmentId]);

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

  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <Card className="mx-auto max-w-2xl border border-border/60 text-center shadow-lg shadow-foreground/5">
        <CardHeader className="items-center space-y-4">
          <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            {error ? (
              <AlertTriangle className="size-8" />
            ) : isLoading ? (
              <LoaderCircle className="size-8 animate-spin" />
            ) : (
              <BadgeCheck className="size-8" />
            )}
          </div>

          <div className="space-y-2">
            <CardTitle className="text-2xl sm:text-3xl">
              {error
                ? "Recommendation unavailable"
                : isLoading
                  ? "Loading recommendation"
                  : "Recommendations ready"}
            </CardTitle>

            <CardDescription className="mx-auto max-w-lg leading-relaxed">
              {error
                ? error
                : isLoading
                  ? "Retrieving your recommendation status."
                  : "Your ranked career matches are ready to review."}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="mx-auto flex max-w-md items-center justify-center gap-2 rounded-2xl border border-border bg-muted/50 px-4 py-3 text-sm text-muted-foreground">
            <span className="truncate">
              {normalizedAssessmentId}
            </span>
            <ArrowRight className="size-4 shrink-0" />
          </div>

          {error ? (
            <Button type="button" variant="outline">
              <Link
                to="/onboarding/assessment"
                className="flex items-center"
              >
                <ArrowLeft data-icon="inline-start" />
                Assessment
              </Link>
            </Button>
          ) : null}
        </CardContent>
      </Card>
    </section>
  );
}
