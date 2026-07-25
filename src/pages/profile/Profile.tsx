import { FormEvent, useCallback, useEffect, useState } from "react";

import {
  CalendarDays,
  Mail,
  RefreshCw,
  Save,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { getCurrentUser, updateCurrentUser } from "@/lib/users";

import type { UserProfile } from "@/types/user";

export default function Profile() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [fullName, setFullName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const loadProfile = useCallback(
    async (signal?: AbortSignal) => getCurrentUser(signal),
    [],
  );

  useEffect(() => {
    const controller = new AbortController();

    loadProfile(controller.signal)
      .then((profile) => {
        if (controller.signal.aborted) {
          return;
        }

        setUser(profile);
        setFullName(profile.fullName ?? "");
        setError(null);
        setIsLoading(false);
      })
      .catch((caughtError) => {
        if (controller.signal.aborted || isAbortError(caughtError)) {
          return;
        }

        setError(getErrorMessage(caughtError));
        setIsLoading(false);
      });

    return () => controller.abort();
  }, [loadProfile]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedName = fullName.trim();

    if (normalizedName.length < 2) {
      setError("Full name must contain at least 2 characters.");
      return;
    }

    setIsSaving(true);
    setError(null);
    setSuccess(null);

    try {
      const updatedUser = await updateCurrentUser({
        fullName: normalizedName,
      });

      setUser(updatedUser);
      setFullName(updatedUser.fullName ?? "");
      setSuccess("Profile updated successfully.");
    } catch (caughtError) {
      setError(getErrorMessage(caughtError));
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) {
    return <ProfileSkeleton />;
  }

  if (!user) {
    return (
      <main className="px-4 py-8 sm:px-6 lg:px-8">
        <Card className="mx-auto max-w-xl">
          <CardHeader>
            <CardTitle>Profile unavailable</CardTitle>

            <CardDescription>
              {error ?? "Unable to load your profile."}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <Button type="button" onClick={() => window.location.reload()}>
              <RefreshCw className="size-4" />
              Reload
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  const hasChanges = fullName.trim() !== (user.fullName ?? "").trim();

  return (
    <main className="min-h-full px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <header>
          <p className="text-sm font-medium text-primary">Account settings</p>

          <h1 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Profile management
          </h1>

          <p className="mt-3 max-w-2xl text-muted-foreground">
            Manage the personal information displayed within your career
            guidance workspace.
          </p>
        </header>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <Card className="border-border/60 shadow-sm">
            <CardHeader>
              <CardTitle>Personal information</CardTitle>

              <CardDescription>
                Your authentication details remain managed securely by Neon
                Auth.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full name</Label>

                  <Input
                    id="fullName"
                    name="fullName"
                    value={fullName}
                    maxLength={100}
                    disabled={isSaving}
                    onChange={(event) => {
                      setFullName(event.target.value);
                      setSuccess(null);
                    }}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email address</Label>

                  <Input id="email" value={user.email} disabled />

                  <p className="text-xs text-muted-foreground">
                    Email changes are managed through your authentication
                    account.
                  </p>
                </div>

                {error ? (
                  <p className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                    {error}
                  </p>
                ) : null}

                {success ? (
                  <p className="rounded-xl bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-400">
                    {success}
                  </p>
                ) : null}

                <Button type="submit" disabled={isSaving || !hasChanges}>
                  <Save className="size-4" />

                  {isSaving ? "Saving..." : "Save changes"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card className="border-border/60 shadow-sm">
            <CardContent className="p-6">
              <div className="flex flex-col items-center text-center">
                {user.avatarUrl ? (
                  <img
                    src={user.avatarUrl}
                    alt={user.fullName ?? "Profile avatar"}
                    className="size-24 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex size-24 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <UserRound className="size-10" />
                  </div>
                )}

                <h2 className="mt-4 font-heading text-xl font-semibold">
                  {user.fullName || "Career Guidance User"}
                </h2>

                <p className="mt-1 text-sm text-muted-foreground">
                  {user.email}
                </p>
              </div>

              <div className="mt-6 space-y-4 border-t border-border/60 pt-6 text-sm">
                <ProfileDetail
                  icon={ShieldCheck}
                  label="Account role"
                  value={formatRole(user.role)}
                />

                <ProfileDetail
                  icon={CalendarDays}
                  label="Member since"
                  value={formatDate(user.createdAt)}
                />

                {/* <ProfileDetail
                  icon={Mail}
                  label="Email status"
                  value="Managed by Neon Auth"
                /> */}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}

function ProfileDetail({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 size-4 shrink-0 text-primary" />

      <div>
        <p className="text-muted-foreground">{label}</p>

        <p className="mt-0.5 font-medium">{value}</p>
      </div>
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <main className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-8">
        <Skeleton className="h-28 rounded-3xl" />

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <Skeleton className="h-96 rounded-3xl" />
          <Skeleton className="h-80 rounded-3xl" />
        </div>
      </div>
    </main>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
  }).format(new Date(value));
}

function formatRole(value: string) {
  return value.charAt(0) + value.slice(1).toLowerCase();
}

function getErrorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Unable to update your profile.";
}

function isAbortError(error: unknown) {
  return error instanceof DOMException && error.name === "AbortError";
}
