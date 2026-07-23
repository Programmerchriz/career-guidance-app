import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { AssessmentCategory } from "@/types/assessment";

interface AssessmentSuccessProps {
  assessmentId: string;
  primaryCategory: AssessmentCategory;
  secondaryCategory: AssessmentCategory | null;
  summary: string;
}

export default function AssessmentSuccess({
  assessmentId,
  primaryCategory,
  secondaryCategory,
  summary,
}: AssessmentSuccessProps) {
  const navigate = useNavigate();

  function handleContinue() {
    navigate(
      `/recommendations/generate?assessmentId=${encodeURIComponent(
        assessmentId,
      )}`,
    );
  }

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
          <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <BadgeCheck className="size-8" />
          </div>

          <div className="space-y-2">
            <CardTitle className="text-2xl sm:text-3xl">
              Assessment processed
            </CardTitle>

            <CardDescription className="mx-auto max-w-lg leading-relaxed">
              Your assessment has been scored and prepared for career
              recommendation generation.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <ResultItem
              label="Primary interest"
              value={formatCategory(primaryCategory)}
            />

            <ResultItem
              label="Secondary interest"
              value={
                secondaryCategory
                  ? formatCategory(secondaryCategory)
                  : "Not available"
              }
            />
          </div>

          <div className="rounded-3xl bg-muted/60 px-8 py-4 text-left">
            <p className="mb-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Assessment summary
            </p>

            <p className="text-sm leading-relaxed text-foreground">{summary}</p>
          </div>
        </CardContent>

        <CardFooter className="justify-center">
          <Button type="button" size="lg" onClick={handleContinue}>
            Generate recommendations
            <ArrowRight data-icon="inline-end" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}

interface ResultItemProps {
  label: string;
  value: string;
}

function ResultItem({ label, value }: ResultItemProps) {
  return (
    <div className="rounded-3xl border border-border bg-background px-8 py-4 text-left">
      <p className="text-xs text-muted-foreground">{label}</p>

      <p className="mt-1 font-heading text-base font-semibold">{value}</p>
    </div>
  );
}

function formatCategory(category: AssessmentCategory) {
  return category.charAt(0) + category.slice(1).toLowerCase();
}
