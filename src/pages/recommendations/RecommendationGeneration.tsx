import { Navigate, useSearchParams } from "react-router-dom";
import { BrainCircuit, LoaderCircle } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function RecommendationGeneration() {
  const [searchParams] = useSearchParams();

  const assessmentId = searchParams.get("assessmentId");

  if (!assessmentId) {
    return <Navigate to="/onboarding/assessment" replace />;
  }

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
              Preparing your recommendations
            </CardTitle>

            <CardDescription className="mx-auto max-w-lg leading-relaxed">
              Your assessment result is ready for the AI recommendation engine.
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <LoaderCircle className="size-4 animate-spin" />
            Recommendation generation will be connected in the recommendation
            phase.
          </div>

          <p className="text-xs text-muted-foreground">
            Assessment reference: {assessmentId}
          </p>
        </CardContent>
      </Card>
    </section>
  );
}
