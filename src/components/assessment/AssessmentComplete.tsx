import { motion } from "framer-motion";
import {
  CheckCircle2,
  LoaderCircle,
  RotateCcw,
  Send,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface AssessmentCompleteProps {
  answeredQuestions: number;
  isSubmitting: boolean;
  submissionError: string | null;
  onReviewAnswers: () => void;
  onResetAssessment: () => void;
  onSubmit: () => void;
}

export default function AssessmentComplete({
  answeredQuestions,
  isSubmitting,
  submissionError,
  onReviewAnswers,
  onResetAssessment,
  onSubmit,
}: AssessmentCompleteProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.97,
        y: 16,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
    >
      <Card className="mx-auto max-w-2xl border border-border/60 text-center shadow-lg shadow-foreground/5">
        <CardHeader className="items-center space-y-4">
          <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <CheckCircle2 className="size-7" />
          </div>

          <div className="space-y-2">
            <CardTitle className="text-2xl sm:text-3xl">
              Ready to submit
            </CardTitle>

            <CardDescription className="mx-auto max-w-lg leading-relaxed">
              You answered all {answeredQuestions} questions. Review your
              answers or submit the assessment.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="rounded-3xl bg-muted/60 px-5 py-4 text-sm text-muted-foreground">
            Your answers will be stored securely and prepared for career
            recommendation analysis.
          </div>

          {submissionError && (
            <p role="alert" className="text-sm text-destructive">
              {submissionError}
            </p>
          )}
        </CardContent>

        <CardFooter className="flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <Button
            type="button"
            variant="outline"
            size="lg"
            disabled={isSubmitting}
            onClick={onReviewAnswers}
          >
            <RotateCcw data-icon="inline-start" />
            Review answers
          </Button>

          <Button
            type="button"
            size="lg"
            disabled={isSubmitting}
            onClick={onSubmit}
          >
            {isSubmitting ? (
              <>
                <LoaderCircle
                  className="animate-spin"
                  data-icon="inline-start"
                />
                Submitting
              </>
            ) : (
              <>
                <Send data-icon="inline-start" />
                Submit assessment
              </>
            )}
          </Button>

          <Button
            type="button"
            variant="destructive"
            size="lg"
            disabled={isSubmitting}
            onClick={onResetAssessment}
          >
            <Trash2 data-icon="inline-start" />
            Start over
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
