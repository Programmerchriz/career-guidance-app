import { AnimatePresence } from "framer-motion";
import { AlertCircle, RefreshCw } from "lucide-react";

import AssessmentComplete from "@/components/assessment/AssessmentComplete";
import AssessmentNavigation from "@/components/assessment/AssessmentNavigation";
import AssessmentProgress from "@/components/assessment/AssessmentProgress";
import AssessmentQuestionCard from "@/components/assessment/AssessmentQuestionCard";
import AssessmentSuccess from "@/components/assessment/AssessmentSuccess";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

import { useAssessment } from "@/hooks/useAssessment";

export default function Assessment() {
  const {
    currentIndex,
    currentQuestion,
    selectedScore,
    answeredQuestions,
    totalQuestions,
    isComplete,
    isLoading,
    isSaving,
    isSubmitting,
    error,
    saveError,
    submissionError,
    submissionResult,
    setAnswer,
    goToPreviousQuestion,
    goToNextQuestion,
    completeAssessment,
    reviewAnswers,
    resetAssessment,
    retryLoading,
    submit,
  } = useAssessment();

  function handleNext() {
    if (!selectedScore) {
      return;
    }

    const isLastQuestion =
      currentIndex === totalQuestions - 1;

    if (isLastQuestion) {
      completeAssessment();
      return;
    }

    goToNextQuestion();
  }

  async function handleResetAssessment() {
    const shouldReset = window.confirm(
      "Are you sure you want to restart the assessment? Your saved progress will be removed.",
    );

    if (!shouldReset) {
      return;
    }

    await resetAssessment();
  }

  if (isLoading) {
    return <AssessmentLoadingState />;
  }

  if (error) {
    return (
      <AssessmentErrorState
        message={error}
        onRetry={retryLoading}
      />
    );
  }

  if (!currentQuestion || totalQuestions === 0) {
    return (
      <AssessmentErrorState
        message="No assessment questions are currently available."
        onRetry={retryLoading}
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
        {submissionResult ? (
          <AssessmentSuccess
            assessmentId={
              submissionResult.assessmentId
            }
            primaryCategory={
              submissionResult.primaryCategory
            }
            secondaryCategory={
              submissionResult.secondaryCategory
            }
            summary={submissionResult.summary}
          />
        ) : !isComplete ? (
          <div className="space-y-8">
            <header className="mx-auto max-w-3xl space-y-3 text-center">
              <p className="text-sm font-semibold tracking-[0.18em] text-primary uppercase">
                Career discovery
              </p>

              <h1 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                Discover where your strengths can take you
              </h1>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Choose the response that best reflects your
                interests. Your progress is saved automatically.
              </p>
            </header>

            <AssessmentProgress
              currentQuestion={currentIndex + 1}
              totalQuestions={totalQuestions}
              answeredQuestions={answeredQuestions}
            />

            <AnimatePresence mode="wait">
              <AssessmentQuestionCard
                key={currentQuestion.id}
                question={currentQuestion}
                selectedScore={selectedScore}
                onSelectScore={(score) =>
                  setAnswer(currentQuestion.id, score)
                }
              />
            </AnimatePresence>

            <AssessmentNavigation
              isFirstQuestion={currentIndex === 0}
              isLastQuestion={
                currentIndex === totalQuestions - 1
              }
              canContinue={Boolean(selectedScore)}
              isSaving={isSaving}
              onPrevious={goToPreviousQuestion}
              onNext={handleNext}
            />

            {saveError && (
              <p
                role="alert"
                className="text-center text-sm text-destructive"
              >
                {saveError}
              </p>
            )}
          </div>
        ) : (
          <AssessmentComplete
            answeredQuestions={answeredQuestions}
            isSubmitting={isSubmitting}
            submissionError={submissionError}
            onReviewAnswers={reviewAnswers}
            onResetAssessment={() => {
              void handleResetAssessment();
            }}
            onSubmit={() => {
              void submit();
            }}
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
