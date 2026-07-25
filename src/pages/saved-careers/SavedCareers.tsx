import { useCallback, useEffect, useMemo, useState } from "react";

import { Link } from "react-router-dom";

import {
  Bookmark,
  BriefcaseBusiness,
  GraduationCap,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { getSavedCareers, removeSavedCareer } from "@/lib/saved-careers";

import type { SavedCareer, SavedCareerData } from "@/types/saved-career";

export default function SavedCareers() {
  const [data, setData] = useState<SavedCareerData | null>(null);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [removingCareerId, setRemovingCareerId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadSavedCareers = useCallback(
    async (signal?: AbortSignal) =>
      getSavedCareers({
        page: 1,
        pageSize: 50,
        signal,
      }),
    [],
  );

  useEffect(() => {
    const controller = new AbortController();

    loadSavedCareers(controller.signal)
      .then((result) => {
        if (controller.signal.aborted) {
          return;
        }

        setData(result);
        setError(null);
        setIsLoading(false);
      })
      .catch((caughtError) => {
        if (controller.signal.aborted || isAbortError(caughtError)) {
          return;
        }

        setData(null);
        setError(getErrorMessage(caughtError));
        setIsLoading(false);
      });

    return () => controller.abort();
  }, [loadSavedCareers]);

  const filteredCareers = useMemo(() => {
    if (!data) {
      return [];
    }

    const normalizedSearch = search.trim().toLowerCase();

    if (!normalizedSearch) {
      return data.savedCareers;
    }

    return data.savedCareers.filter(({ career }) =>
      [
        career.title,
        career.industry,
        career.description,
        ...career.industries,
        ...career.skills,
      ].some((value) => value.toLowerCase().includes(normalizedSearch)),
    );
  }, [data, search]);

  const handleRemove = async (careerId: string) => {
    if (!data || removingCareerId) {
      return;
    }

    const previousData = data;

    setRemovingCareerId(careerId);

    setData({
      ...data,
      savedCareers: data.savedCareers.filter(
        (savedCareer) => savedCareer.careerId !== careerId,
      ),
      pagination: {
        ...data.pagination,
        total: Math.max(0, data.pagination.total - 1),
      },
    });

    try {
      const removed = await removeSavedCareer(careerId);

      if (!removed) {
        setData(previousData);
      }
    } catch (caughtError) {
      setData(previousData);
      setError(getErrorMessage(caughtError));
    } finally {
      setRemovingCareerId(null);
    }
  };

  const handleRetry = async () => {
    setIsLoading(true);
    setError(null);

    try {
      setData(await loadSavedCareers());
    } catch (caughtError) {
      setError(getErrorMessage(caughtError));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-full px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <header>
          <p className="text-sm font-medium text-primary">Career collection</p>

          <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Saved careers
          </h1>

          <p className="mt-3 max-w-2xl text-muted-foreground">
            Revisit career paths that caught your attention and compare their
            skills, education requirements, salary information, and outlook.
          </p>
        </header>

        {!isLoading && data && data.savedCareers.length > 0 ? (
          <div className="relative max-w-xl">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

            <Input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search saved careers"
              className="pl-9"
            />
          </div>
        ) : null}

        {error ? (
          <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
            {error}
          </div>
        ) : null}

        {isLoading ? (
          <SavedCareersSkeleton />
        ) : !data || data.savedCareers.length === 0 ? (
          <EmptySavedCareers />
        ) : filteredCareers.length === 0 ? (
          <Card className="border-dashed">
            <CardContent className="py-14 text-center">
              <Search className="mx-auto size-7 text-muted-foreground" />

              <h2 className="mt-4 font-heading text-lg font-semibold">
                No matching careers
              </h2>

              <p className="mt-2 text-sm text-muted-foreground">
                Try another career, industry, or skill.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredCareers.map((savedCareer) => (
              <SavedCareerCard
                key={savedCareer.id}
                savedCareer={savedCareer}
                isRemoving={removingCareerId === savedCareer.careerId}
                onRemove={() => {
                  void handleRemove(savedCareer.careerId);
                }}
              />
            ))}
          </div>
        )}

        {!isLoading && !data ? (
          <Button
            type="button"
            onClick={() => {
              void handleRetry();
            }}
          >
            <RefreshCw className="size-4" />
            Try again
          </Button>
        ) : null}
      </div>
    </main>
  );
}

function SavedCareerCard({
  savedCareer,
  isRemoving,
  onRemove,
}: {
  savedCareer: SavedCareer;
  isRemoving: boolean;
  onRemove: () => void;
}) {
  const { career } = savedCareer;

  return (
    <Card className="flex h-full flex-col border-border/60 shadow-sm">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <CardTitle className="text-xl">{career.title}</CardTitle>

            <CardDescription className="mt-1">
              {career.industry}
            </CardDescription>
          </div>

          <Bookmark className="size-5 shrink-0 fill-current text-primary" />
        </div>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col">
        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {career.description}
        </p>

        <div className="mt-5 space-y-3 text-sm">
          <div className="flex items-start gap-2">
            <GraduationCap className="mt-0.5 size-4 shrink-0 text-primary" />

            <span>{career.educationLevel}</span>
          </div>

          {career.salaryRange ? (
            <p>
              <span className="font-medium">Salary:</span> {career.salaryRange}
            </p>
          ) : null}

          {career.outlook ? (
            <p>
              <span className="font-medium">Outlook:</span> {career.outlook}
            </p>
          ) : null}
        </div>

        {career.skills.length > 0 ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {career.skills.slice(0, 4).map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : null}

        <Button
          type="button"
          variant="outline"
          disabled={isRemoving}
          onClick={onRemove}
          className="mt-6 w-full text-destructive hover:text-destructive"
        >
          <Trash2 className="size-4" />

          {isRemoving ? "Removing..." : "Remove saved career"}
        </Button>
      </CardContent>
    </Card>
  );
}

function EmptySavedCareers() {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center py-16 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <BriefcaseBusiness className="size-6" />
        </div>

        <h2 className="mt-5 font-heading text-xl font-semibold">
          No saved careers yet
        </h2>

        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Complete an assessment and save interesting careers from your
          recommendation results.
        </p>

        <Link
          to="/onboarding/assessment"
          className="mt-6 text-sm font-medium text-primary hover:underline"
        >
          Take a career assessment
        </Link>
      </CardContent>
    </Card>
  );
}

function SavedCareersSkeleton() {
  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {Array.from({
        length: 6,
      }).map((_, index) => (
        <Skeleton key={index} className="h-96 rounded-3xl" />
      ))}
    </div>
  );
}

function getErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Unable to load saved careers.";
}

function isAbortError(error: unknown) {
  return error instanceof DOMException && error.name === "AbortError";
}
