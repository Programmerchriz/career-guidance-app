import { motion } from "framer-motion";
import { CheckCircle2, RotateCcw, Trash2 } from "lucide-react";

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
  onReviewAnswers: () => void;
  onResetAssessment: () => void;
}

export default function AssessmentComplete({
  answeredQuestions,
  onReviewAnswers,
  onResetAssessment,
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
              Assessment completed
            </CardTitle>

            <CardDescription className="mx-auto max-w-lg leading-relaxed">
              You answered all {answeredQuestions} questions. Your progress has
              been saved locally and is ready for submission in Phase 3.5.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <div className="rounded-3xl bg-muted/60 px-5 py-4 text-sm text-muted-foreground">
            You can review your answers or restart the assessment. Final backend
            submission will be added next.
          </div>
        </CardContent>

        <CardFooter className="flex-col justify-center gap-3 sm:flex-row">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={onReviewAnswers}
          >
            <RotateCcw data-icon="inline-start" />
            Review answers
          </Button>

          <Button
            type="button"
            variant="destructive"
            size="lg"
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
