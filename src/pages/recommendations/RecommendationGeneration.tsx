import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Navigate, useNavigate, useSearchParams } from "react-router-dom";
import {
  AlertTriangle,
  BrainCircuit,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  generateRecommendation,
  getRecommendation,
  retryRecommendation,
} from "@/lib/recommendation";
import {
  RecommendationApiError,
  type RecommendationBatch,
  type RecommendationStatus,
} from "@/types/recommendation";

const POLL_INTERVAL_MS = 2000;

type GenerationState =
  | "checking"
  | "generating"
  | "polling"
  | "failed";

export default function RecommendationGeneration() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const assessmentId = useMemo(
    () => searchParams.get("assessmentId")?.trim() ?? "",
    [searchParams],
  );

  const [state, setState] = useState<GenerationState>("checking");
  const [batch, setBatch] = useState<RecommendationBatch | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isRetrying, setIsRetrying] = useState(false);

  const intervalRef = useRef<number | null>(null);

  const clearPolling = useCallback(() => {
    if (intervalRef.current === null) {
      return;
    }

    window.clearInterval(intervalRef.current);
    intervalRef.current = null;
  }, []);

  const navigateToResults = useCallback(() => {
    navigate(`/recommendations/${encodeURIComponent(assessmentId)}`, {
      replace: true,
    });
  }, [assessmentId, navigate]);

  useEffect(() => {
    if (!assessmentId) {
      return;
    }

    const controller = new AbortController();

    async function prepareRecommendation() {
      try {
        setState("checking");
        setError(null);

        const existingRecommendation = await getRecommendation(
          assessmentId,
          controller.signal,
        );

        if (controller.signal.aborted) {
          return;
        }

        setBatch(existingRecommendation);

        if (existingRecommendation.status === "COMPLETED") {
          navigateToResults();
          return;
        }

        if (existingRecommendation.status === "FAILED") {
          setState("failed");
          setError(
            existingRecommendation.failureReason ||
              "Recommendation generation failed.",
          );
          return;
        }

        setState("polling");
      } catch (caughtError) {
        if (isAbortError(caughtError)) {
          return;
        }

        if (
          caughtError instanceof RecommendationApiError &&
          caughtError.statusCode !== 404
        ) {
          setState("failed");
          setError(caughtError.message);
          return;
        }

        try {
          setState("generating");

          const result = await generateRecommendation(
            {
              assessmentId,
            },
            controller.signal,
          );

          if (controller.signal.aborted) {
            return;
          }

          setBatch(result.batch);

          if (result.batch.status === "COMPLETED") {
            navigateToResults();
            return;
          }

          if (result.batch.status === "FAILED") {
            setState("failed");
            setError(
              result.batch.failureReason ||
                "Recommendation generation failed.",
            );
            return;
          }

          setState("polling");
        } catch (generationError) {
          if (isAbortError(generationError)) {
            return;
          }

          if (
            generationError instanceof RecommendationApiError &&
            generationError.statusCode === 409
          ) {
            setState("polling");
            return;
          }

          setState("failed");
          setError(getErrorMessage(generationError));
        }
      }
    }

    void prepareRecommendation();

    return () => {
      controller.abort();
      clearPolling();
    };
  }, [assessmentId, clearPolling, navigateToResults]);

  useEffect(() => {
    if (!assessmentId || state !== "polling") {
      return;
    }

    const controller = new AbortController();

    intervalRef.current = window.setInterval(async () => {
      try {
        const recommendation = await getRecommendation(
          assessmentId,
          controller.signal,
        );

        setBatch(recommendation);

        if (recommendation.status === "COMPLETED") {
          clearPolling();
          navigateToResults();
          return;
        }

        if (recommendation.status === "FAILED") {
          clearPolling();
          setState("failed");
          setError(
            recommendation.failureReason ||
              "Recommendation generation failed.",
          );
        }
      } catch (caughtError) {
        if (isAbortError(caughtError)) {
          return;
        }

        clearPolling();
        setState("failed");
        setError(getErrorMessage(caughtError));
      }
    }, POLL_INTERVAL_MS);

    return () => {
      controller.abort();
      clearPolling();
    };
  }, [assessmentId, clearPolling, navigateToResults, state]);

  const handleRetry = useCallback(async () => {
    if (!assessmentId) {
      return;
    }

    const controller = new AbortController();

    try {
      clearPolling();
      setIsRetrying(true);
      setState("generating");
      setError(null);

      const result = await retryRecommendation(
        assessmentId,
        controller.signal,
      );

      setBatch(result.batch);

      if (result.batch.status === "COMPLETED") {
        navigateToResults();
        return;
      }

      if (result.batch.status === "FAILED") {
        setState("failed");
        setError(
          result.batch.failureReason ||
            "Recommendation generation failed.",
        );
        return;
      }

      setState("polling");
    } catch (caughtError) {
      if (isAbortError(caughtError)) {
        return;
      }

      if (
        caughtError instanceof RecommendationApiError &&
        caughtError.statusCode === 409
      ) {
        setState("polling");
        return;
      }

      setState("failed");
      setError(getErrorMessage(caughtError));
    } finally {
      setIsRetrying(false);
    }
  }, [assessmentId, clearPolling, navigateToResults]);

  if (!assessmentId) {
    return <Navigate to="/onboarding/assessment" replace />;
  }

  const isFailed = state === "failed";

  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-6 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-primary/10 to-transparent"
      />

      <Card className="mx-auto max-w-2xl border border-border/60 text-center shadow-lg shadow-foreground/5">
        <CardHeader className="items-center space-y-4">
          <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <BrainCircuit className="size-8" />
          </div>

          <div className="space-y-2">
            <CardTitle className="text-2xl sm:text-3xl">
              {isFailed
                ? "Generation paused"
                : "Preparing your recommendations"}
            </CardTitle>

            <CardDescription className="mx-auto max-w-lg leading-relaxed">
              {isFailed
                ? "We could not finish generating your recommendations."
                : "Your assessment result is being matched with career paths."}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          {isFailed ? (
            <div className="space-y-5">
              <div className="mx-auto flex max-w-lg items-start gap-3 rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-left text-sm text-destructive">
                <AlertTriangle className="mt-0.5 size-4 shrink-0" />
                <p>{error}</p>
              </div>

              <Button
                type="button"
                onClick={handleRetry}
                disabled={isRetrying}
              >
                {isRetrying ? (
                  <LoaderCircle className="animate-spin" data-icon="inline-start" />
                ) : (
                  <RefreshCw data-icon="inline-start" />
                )}
                Retry
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                <LoaderCircle className="size-4 animate-spin" />
                {getStatusText(state, batch?.status)}
              </div>

              <div className="mx-auto h-2 max-w-md overflow-hidden rounded-full bg-muted">
                <div className="h-full w-2/3 animate-pulse rounded-full bg-primary" />
              </div>
            </div>
          )}

          <p className="text-xs text-muted-foreground">
            Assessment reference: {assessmentId}
          </p>
        </CardContent>
      </Card>
    </section>
  );
}

function getStatusText(
  state: GenerationState,
  status?: RecommendationStatus,
) {
  if (state === "checking") {
    return "Checking recommendation status.";
  }

  if (state === "polling") {
    return status === "PROCESSING"
      ? "Generation is still running."
      : "Waiting for the latest recommendation state.";
  }

  return "Generating ranked career matches.";
}

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Unable to generate recommendations.";
}

function isAbortError(error: unknown) {
  return (
    error instanceof DOMException &&
    error.name === "AbortError"
  );
}
