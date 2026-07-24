import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  GraduationCap,
  Lightbulb,
  Sparkles,
  TrendingUp,
  WalletCards,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { CareerRecommendation } from "@/types/recommendation";

import MatchScoreBadge from "./MatchScoreBadge";
import SavedCareerButton from "./SavedCareerButton";
import { useState } from "react";

interface RecommendationCardProps {
  recommendation: CareerRecommendation;
  isSaved: boolean;
  isSaving: boolean;
  onToggleSaved: (recommendation: CareerRecommendation) => void;
}

export default function RecommendationCard({
  recommendation,
  isSaved,
  isSaving,
  onToggleSaved,
}: RecommendationCardProps) {
  const [ accordionOpen, setaccordionOpen ] = useState(false);
  const handleAccordion = () => setaccordionOpen(!accordionOpen);

  const {
    career,
    rank,
    explanation,
    aiExplanation,
    matchScore,
    primaryCategory,
    secondaryCategory,
  } = recommendation;

  const recommendationExplanation = aiExplanation || explanation || career.description;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 16,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.35,
        delay: Math.min(rank - 1, 5) * 0.06,
      }}
    >
      <Card className="h-full border border-border/60 shadow-lg shadow-foreground/5">
        <CardHeader className="gap-4">
          <div className="flex min-w-0 items-start gap-4">
            <MatchScoreBadge score={matchScore} />

            {/* Fix needed */}
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                  #{rank} recommendation
                </span>

                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                  {career.industry}
                </span>
              </div>

              <CardTitle className="text-xl sm:text-2xl">
                {career.title}
              </CardTitle>

              <div>
                <CardDescription className="leading-relaxed">
                  {recommendationExplanation}
                </CardDescription>
              </div>
            </div>
          </div>

          <CardAction className="static col-auto row-auto self-auto justify-self-auto">
            <SavedCareerButton
              careerTitle={career.title}
              isSaved={isSaved}
              isLoading={isSaving}
              onClick={() => onToggleSaved(recommendation)}
            />
          </CardAction>
        </CardHeader>

        <CardContent className="space-y-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <InformationItem
              icon={GraduationCap}
              label="Education"
              value={career.educationLevel}
            />

            <InformationItem
              icon={WalletCards}
              label="Salary"
              value={career.salaryRange || "Varies by experience and location"}
            />

            <InformationItem
              icon={TrendingUp}
              label="Career outlook"
              value={career.outlook || "Industry demand varies by market"}
            />

            <InformationItem
              icon={BriefcaseBusiness}
              label="Interest alignment"
              value={formatCategoryPair(primaryCategory, secondaryCategory)}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Lightbulb className="size-4 text-primary" />
              Core skills
            </div>

            {career.skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {career.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-muted/50 px-3 py-1.5 text-xs text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Skills information is not available.
              </p>
            )}
          </div>

          <Accordion className="rounded-3xl">
            <AccordionItem value="career-details">
              <AccordionTrigger
                className={`${accordionOpen ? "pt-6 px-6" : ""}`}
                onClick={handleAccordion}
              >
                More career details
              </AccordionTrigger>

              <AccordionContent>
                <div className="space-y-5 px-3">
                  <DetailSection
                    title="About this career"
                    content={career.description}
                  />

                  <DetailList
                    title="Education paths"
                    values={career.educationPaths}
                  />

                  <DetailList
                    title="Related industries"
                    values={
                      career.industries.length > 0
                        ? career.industries
                        : [career.industry]
                    }
                    className="mb-3"
                  />

                  {aiExplanation ? (
                    <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4">
                      <div className="mb-2 flex items-center gap-2 font-medium text-primary">
                        <Sparkles className="size-4" />
                        AI insight
                      </div>

                      <p className="leading-relaxed text-muted-foreground">
                        {aiExplanation}
                      </p>
                    </div>
                  ) : null}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>
    </motion.article>
  );
}

interface InformationItemProps {
  icon: React.ComponentType<{
    className?: string;
  }>;
  label: string;
  value: string;
}

function InformationItem({ icon: Icon, label, value }: InformationItemProps) {
  return (
    <div className="rounded-2xl border border-border/60 bg-muted/30 p-4 px-6">
      <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
        <Icon className="size-4 text-primary" />
        {label}
      </div>

      <p className="font-medium leading-relaxed">{value}</p>
    </div>
  );
}

function DetailSection({ title, content }: { title: string; content: string }) {
  return (
    <div>
      <h3 className="my-2 font-heading font-medium">{title}</h3>

      <p className="leading-relaxed text-muted-foreground">{content}</p>
    </div>
  );
}

function DetailList({ title, values, className }: { title: string; values: string[], className?: string }) {
  return (
    <div className={className ?? ""}>
      <h3 className="mb-2 font-heading font-medium">{title}</h3>

      {values.length > 0 ? (
        <ul className="space-y-2 text-muted-foreground">
          {values.map((value) => (
            <li key={value} className="flex items-start gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
              <span>{value}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">
          No information is currently available.
        </p>
      )}
    </div>
  );
}

function formatCategoryPair(
  primaryCategory: CareerRecommendation["primaryCategory"],
  secondaryCategory: CareerRecommendation["secondaryCategory"],
) {
  const categories = [primaryCategory, secondaryCategory]
    .filter(Boolean)
    .map((category) => formatCategory(category as string));

  return categories.length > 0
    ? categories.join(" + ")
    : "RIASEC career interests";
}

function formatCategory(category: string) {
  return category.charAt(0) + category.slice(1).toLowerCase();
}
