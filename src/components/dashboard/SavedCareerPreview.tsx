import { Link } from "react-router-dom";
import { ArrowRight, Bookmark, GraduationCap } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import type { DashboardSavedCareer } from "@/types/dashboard";

interface SavedCareerPreviewProps {
  savedCareers: DashboardSavedCareer[];
}

export default function SavedCareerPreview({
  savedCareers,
}: SavedCareerPreviewProps) {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <div>
            <CardTitle>Saved careers</CardTitle>

            <CardDescription>
              Career paths you have saved for later.
            </CardDescription>
          </div>

          <Link
            to="/saved-careers"
            className={buttonVariants({
              variant: "ghost",
              size: "sm",
            })}
          >
            View all
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </CardHeader>

      <CardContent>
        {savedCareers.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {savedCareers.map((savedCareer) => (
              <div
                key={savedCareer.id}
                className="rounded-2xl border border-border/60 bg-muted/20 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium">
                      {savedCareer.career.title}
                    </p>

                    <p className="mt-1 text-sm text-muted-foreground">
                      {savedCareer.career.industry}
                    </p>
                  </div>

                  <Bookmark className="size-4 shrink-0 fill-current text-primary" />
                </div>

                <div className="mt-4 flex items-start gap-2 text-sm text-muted-foreground">
                  <GraduationCap className="mt-0.5 size-4 shrink-0" />

                  <span>{savedCareer.career.educationLevel}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-border p-8 text-center">
            <div className="flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
              <Bookmark className="size-5" />
            </div>

            <p className="mt-4 font-medium">No saved careers</p>

            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              Save interesting careers from your recommendation results to
              compare them later.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
