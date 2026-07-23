import { motion } from "framer-motion";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

import type { AssessmentQuestion, AssessmentScore } from "@/types/assessment";

interface AssessmentQuestionCardProps {
  question: AssessmentQuestion;
  selectedScore?: AssessmentScore;
  onSelectScore: (score: AssessmentScore) => void;
}

const scoreOptions: {
  score: AssessmentScore;
  label: string;
}[] = [
  {
    score: 1,
    label: "Strongly disagree",
  },
  {
    score: 2,
    label: "Disagree",
  },
  {
    score: 3,
    label: "Neutral",
  },
  {
    score: 4,
    label: "Agree",
  },
  {
    score: 5,
    label: "Strongly agree",
  },
];

export default function AssessmentQuestionCard({
  question,
  selectedScore,
  onSelectScore,
}: AssessmentQuestionCardProps) {
  return (
    <motion.div
      key={question.id}
      initial={{
        opacity: 0,
        y: 18,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: -18,
      }}
      transition={{
        duration: 0.25,
        ease: "easeOut",
      }}
    >
      <Card className="border border-border/60 shadow-lg shadow-foreground/5">
        <CardHeader className="space-y-3">
          <CardDescription className="text-xs font-semibold tracking-[0.18em] uppercase">
            Career assessment
          </CardDescription>

          <CardTitle className="max-w-3xl text-xl leading-relaxed sm:text-2xl">
            {question.question}
          </CardTitle>
        </CardHeader>

        <CardContent>
          <fieldset>
            <legend className="sr-only">
              Select how strongly you agree with this statement
            </legend>

            <div className="grid gap-3 grid-cols-2 sm:grid-cols-5">
              {scoreOptions.map((option) => {
                const isSelected = selectedScore === option.score;

                return (
                  <button
                    key={option.score}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelectScore(option.score)}
                    className={cn(
                      "flex sm:min-h-24 flex-col items-center justify-center gap-0 rounded-3xl border sm:px-3 py-3 sm:py-4 text-center transition-all duration-200",
                      "focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/30",
                      isSelected
                        ? "border-primary bg-primary text-primary-foreground shadow-md"
                        : "border-border bg-background hover:border-primary/50 hover:bg-muted",
                    )}
                  >
                    <span className="text-lg font-semibold">
                      {option.score}
                    </span>

                    <span className="text-xs leading-snug">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        </CardContent>
      </Card>
    </motion.div>
  );
}
