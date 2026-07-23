import { motion } from "framer-motion";
import { CheckCircle2, RotateCcw } from "lucide-react";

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
}

export default function AssessmentComplete({
  answeredQuestions,
  onReviewAnswers,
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
              You answered all {answeredQuestions} questions. Review your
              answers before submission is added in the next phase.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent>
          <div className="rounded-3xl bg-muted/60 px-5 py-4 text-sm text-muted-foreground">
            Your answers currently remain on this page only. Persistent state
            and resume support will be added in Phase 3.4.
          </div>
        </CardContent>

        <CardFooter className="justify-center">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={onReviewAnswers}
          >
            <RotateCcw data-icon="inline-start" />
            Review answers
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
