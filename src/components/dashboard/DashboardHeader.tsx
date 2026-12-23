import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

interface DashboardHeaderProps {
  fullName: string | null;
  hasCompletedAssessment: boolean;
}

export default function DashboardHeader({
  fullName,
  hasCompletedAssessment,
}: DashboardHeaderProps) {
  const firstName = fullName?.trim().split(/\s+/)[0] ?? "there";

  return (
    <motion.header
      initial={{
        opacity: 0,
        y: 12,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      className="relative overflow-hidden rounded-4xl border border-border/60 bg-card p-6 shadow-lg shadow-foreground/5 sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 size-64 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
            {/* <Sparkles className="size-4" /> */}
            Personalized workspace
          </div>

          <h1 className="mt-4 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Welcome back, {firstName}
          </h1>

          <p className="mt-3 leading-relaxed text-muted-foreground">
            Review your assessments, revisit career recommendations, and
            continue building a clearer path toward your career goals.
          </p>
        </div>

        <Link
          to="/onboarding/assessment"
          className={cn(
            buttonVariants({
              size: "lg",
            }),
            "w-full lg:w-auto",
          )}
        >
          {hasCompletedAssessment
            ? "Take another assessment"
            : "Start your assessment"}

          <ArrowRight className="size-4" />
        </Link>
      </div>
    </motion.header>
  );
}
