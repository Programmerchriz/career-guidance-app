import { useState } from "react";

import {
  Bookmark,
  BrainCircuit,
  LayoutDashboard,
  Menu,
  UserRound,
  X,
} from "lucide-react";

import { NavLink } from "react-router-dom";

import { Button } from "@/components/ui/button";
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

export default function DashboardMobileNav() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        size="icon"
        variant="ghost"
        aria-label="Open navigation"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(true)}
        className="lg:hidden"
      >
        <Menu className="size-5" />
      </Button>

      {isOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          <aside className="relative h-full w-[min(20rem,85vw)] border-r border-border bg-card p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <p className="font-heading text-lg font-semibold">
                Career Guidance
              </p>

              <Button
                type="button"
                size="icon"
                variant="ghost"
                aria-label="Close navigation"
                onClick={() => setIsOpen(false)}
              >
                <X className="size-5" />
              </Button>
            </div>

            <nav className="mt-8 space-y-1">
              {navigationItems.map(({ label, to, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium",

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
          </aside>
        </div>
      ) : null}
    </>
  );
}
