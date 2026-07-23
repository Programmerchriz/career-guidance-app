import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { AlertCircle, RefreshCw } from "lucide-react";

import AssessmentComplete from "@/components/assessment/AssessmentComplete";
import AssessmentNavigation from "@/components/assessment/AssessmentNavigation";
import AssessmentProgress from "@/components/assessment/AssessmentProgress";
import AssessmentQuestionCard from "@/components/assessment/AssessmentQuestionCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getAssessmentQuestions } from "@/lib/assessment";

import type {
  AssessmentAnswers,
  AssessmentQuestion,
  AssessmentScore,
} from "@/types/assessment";

export default function Assessment() {
  const [questions, setQuestions] = useState<AssessmentQuestion[]>([]);
  const [answers, setAnswers] = useState<AssessmentAnswers>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadQuestions() {
      try {
        setIsLoading(true);
        setError(null);

        const assessmentQuestions = await getAssessmentQuestions(
          controller.signal,
        );

        setQuestions(assessmentQuestions);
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
            : "Unable to load the assessment.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadQuestions();

    return () => {
      controller.abort();
    };
  }, [reloadKey]);

  const currentQuestion = questions[currentIndex];

  const answeredQuestions = useMemo(
    () => Object.keys(answers).length,
    [answers],
  );

  const selectedScore = currentQuestion
    ? answers[currentQuestion.id]
    : undefined;

  const handleSelectScore = useCallback(
    (score: AssessmentScore) => {
      if (!currentQuestion) {
        return;
      }

      setAnswers((currentAnswers) => ({
        ...currentAnswers,
        [currentQuestion.id]: score,
      }));
    },
    [currentQuestion],
  );

  function handlePrevious() {
    setCurrentIndex((index) => Math.max(index - 1, 0));
  }

  function handleNext() {
    if (!selectedScore) {
      return;
    }

    const isLastQuestion = currentIndex === questions.length - 1;

    if (isLastQuestion) {
      setIsComplete(true);
      return;
    }

    setCurrentIndex((index) => Math.min(index + 1, questions.length - 1));
  }

  function handleReviewAnswers() {
    setIsComplete(false);
    setCurrentIndex(Math.max(questions.length - 1, 0));
  }

  function handleRetry() {
    setReloadKey((key) => key + 1);
  }

  if (isLoading) {
    return <AssessmentLoadingState />;
  }

  if (error) {
    return <AssessmentErrorState message={error} onRetry={handleRetry} />;
  }

  if (questions.length === 0) {
    return (
      <AssessmentErrorState
        message="No assessment questions are currently available."
        onRetry={handleRetry}
      />
    );
  }

  return (
    <section className="relative overflow-hidden px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-primary/10 to-transparent"
      />

      <div className="mx-auto max-w-5xl">
        {!isComplete ? (
          <div className="space-y-8">
            <header className="mx-auto max-w-3xl space-y-3 text-center">
              <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
                Career discovery
              </p>

              <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                Discover where your strengths can take you
              </h1>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Choose the response that best reflects your interests. There are
                no right or wrong answers.
              </p>
            </header>

            <AssessmentProgress
              currentQuestion={currentIndex + 1}
              totalQuestions={questions.length}
              answeredQuestions={answeredQuestions}
            />

            <AnimatePresence mode="wait">
              <AssessmentQuestionCard
                key={currentQuestion.id}
                question={currentQuestion}
                selectedScore={selectedScore}
                onSelectScore={handleSelectScore}
              />
            </AnimatePresence>

            <AssessmentNavigation
              isFirstQuestion={currentIndex === 0}
              isLastQuestion={currentIndex === questions.length - 1}
              canContinue={Boolean(selectedScore)}
              onPrevious={handlePrevious}
              onNext={handleNext}
            />
          </div>
        ) : (
          <AssessmentComplete
            answeredQuestions={answeredQuestions}
            onReviewAnswers={handleReviewAnswers}
          />
        )}
      </div>
    </section>
  );
}

function AssessmentLoadingState() {
  return (
    <section className="px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="mx-auto max-w-3xl space-y-3 text-center">
          <div className="mx-auto h-4 w-36 animate-pulse rounded-full bg-muted" />
          <div className="mx-auto h-10 w-full max-w-xl animate-pulse rounded-2xl bg-muted" />
          <div className="mx-auto h-5 w-full max-w-md animate-pulse rounded-xl bg-muted" />
        </div>

        <div className="h-2 animate-pulse rounded-full bg-muted" />

        <Card className="min-h-80 animate-pulse">
          <CardContent className="space-y-6 pt-4">
            <div className="h-7 w-4/5 rounded-xl bg-muted" />

            <div className="grid gap-3 sm:grid-cols-5">
              {Array.from({ length: 5 }).map((_, index) => (
                <div key={index} className="h-24 rounded-3xl bg-muted" />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}

interface AssessmentErrorStateProps {
  message: string;
  onRetry: () => void;
}

function AssessmentErrorState({ message, onRetry }: AssessmentErrorStateProps) {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <Card className="mx-auto max-w-xl text-center">
        <CardContent className="flex flex-col items-center gap-5 py-8">
          <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <AlertCircle className="size-6" />
          </div>

          <div className="space-y-2">
            <h1 className="font-heading text-xl font-semibold">
              Unable to load assessment
            </h1>

            <p className="text-sm text-muted-foreground">{message}</p>
          </div>

          <Button type="button" variant="outline" onClick={onRetry}>
            <RefreshCw data-icon="inline-start" />
            Try again
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}
