import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import {
  Bookmark,
  BrainCircuit,
  Compass,
  LayoutDashboard,
  Menu,
  UserRound,
  X,
} from "lucide-react";

import { Link, NavLink } from "react-router-dom";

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

      <AnimatePresence>
        {isOpen ? (
          <div className="fixed inset-0 z-50 h-screen lg:hidden">
            <button
              type="button"
              aria-label="Close navigation"
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{
                duration: 0.25,
                ease: "easeOut",
              }}
              className="relative flex flex-col h-full w-[min(20rem,85vw)] border-r border-border bg-card p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <Link
                  to="/"
                  onClick={() =>
                    setIsOpen(false)
                  }
                  className="flex items-center gap-3 rounded-xl"
                  aria-label="Return to home page"
                >
                  <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                    <Compass className="size-5" />
                  </div>
                  <div>
                    <p className="font-heading text-lg font-semibold">
                      Career Guidance
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Find your path
                    </p>
                  </div>
                </Link>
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
              <nav className="mt-8 space-y-1 bg-card">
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

              <div className="mt-auto rounded-2xl bg-primary/10 p-4">
                <p className="text-sm font-medium text-primary">Career progress</p>

                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Continue exploring careers and revisit your assessment results
                  anytime.
                </p>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
