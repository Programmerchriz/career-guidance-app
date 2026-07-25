import {
  Bookmark,
  BrainCircuit,
  Compass,
  LayoutDashboard,
  UserRound,
} from "lucide-react";

import { Link, NavLink } from "react-router-dom";

import { cn } from "@/lib/utils";

const navigationItems = [
  {
    label: "Overview",
    to: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Assessments",
    to: "/assessments",
    icon: BrainCircuit,
  },
  {
    label: "Saved careers",
    to: "/saved-careers",
    icon: Bookmark,
  },
  {
    label: "Profile",
    to: "/profile",
    icon: UserRound,
  },
];

export default function DashboardSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-border/60 bg-card/70 lg:block">
      <div className="sticky top-0 flex h-screen flex-col px-4 py-6">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2"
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

        <nav className="mt-8 space-y-1">
          {navigationItems.map(({ label, to, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",

                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )
              }
            >
              <Icon className="size-4" />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto rounded-2xl bg-primary/10 p-4">
          <p className="text-sm font-medium text-primary">Career progress</p>

          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Continue exploring careers and revisit your assessment results
            anytime.
          </p>
        </div>
      </div>
    </aside>
  );
}
