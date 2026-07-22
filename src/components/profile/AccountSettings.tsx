import { Button } from "@/components/ui/button";

export default function AccountSettings() {
  return (
    <div className="rounded-3xl border bg-card p-8">
      <h2 className="text-xl font-semibold">Account</h2>

      <p className="mt-2 text-muted-foreground">
        Manage your account preferences.
      </p>

      <Button variant="destructive" className="mt-8">
        Sign Out
      </Button>
    </div>
  );
}
