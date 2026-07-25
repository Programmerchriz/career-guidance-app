import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

export default function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-3 rounded-xl sm:px-3 py-2"
      aria-label="Return to home page"
    >
      <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
        <Compass className="size-5" />
      </div>

      <div className="min-w-0">
        <p className="truncate font-heading text-lg font-semibold tracking-tight">
          Career Guidance
        </p>

        <p className="text-xs text-muted-foreground">
          Find your path
        </p>
      </div>
    </Link>
  );
}
