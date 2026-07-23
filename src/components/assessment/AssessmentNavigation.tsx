import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";

interface AssessmentNavigationProps {
  isFirstQuestion: boolean;
  isLastQuestion: boolean;
  canContinue: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

export default function AssessmentNavigation({
  isFirstQuestion,
  isLastQuestion,
  canContinue,
  onPrevious,
  onNext,
}: AssessmentNavigationProps) {
  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
      <Button
        type="button"
        variant="outline"
        size="lg"
        disabled={isFirstQuestion}
        onClick={onPrevious}
        className="w-full sm:w-auto"
      >
        <ArrowLeft data-icon="inline-start" />
        Previous
      </Button>

      <Button
        type="button"
        size="lg"
        disabled={!canContinue}
        onClick={onNext}
        className="w-full sm:w-auto"
      >
        {isLastQuestion ? (
          <>
            Finish
            <Check data-icon="inline-end" />
          </>
        ) : (
          <>
            Next
            <ArrowRight data-icon="inline-end" />
          </>
        )}
      </Button>
    </div>
  );
}
