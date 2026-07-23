interface AssessmentProgressProps {
  currentQuestion: number;
  totalQuestions: number;
  answeredQuestions: number;
}

export default function AssessmentProgress({
  currentQuestion,
  totalQuestions,
  answeredQuestions,
}: AssessmentProgressProps) {
  const progress =
    totalQuestions > 0 ? (answeredQuestions / totalQuestions) * 100 : 0;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-4 text-sm">
        <p className="font-medium text-foreground">
          Question {currentQuestion} of {totalQuestions}
        </p>

        <p className="text-muted-foreground">{answeredQuestions} answered</p>
      </div>

      <div
        className="h-2 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-label="Assessment progress"
        aria-valuemin={0}
        aria-valuemax={totalQuestions}
        aria-valuenow={answeredQuestions}
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-300 ease-out"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>
    </div>
  );
}
