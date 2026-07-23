import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

import UserMenu from "@/components/shared/UserMenu";
import NavLinks from "./NavLinks";
import ThemeToggle from "../ThemeToggle";
import { Button } from "@/components/ui/button";

export default function MobileNav() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const isAuthenticated = !!user;

  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button onClick={() => setOpen(!open)}>
        {open ? (
          <X className="hover:cursor-pointer" />
        ) : (
          <Menu className="hover:cursor-pointer" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            className="absolute left-0 top-20 flex w-full flex-col gap-5 border-b bg-background p-6"
          >
            <NavLinks mobile />

            <ThemeToggle />

            {isAuthenticated ? (
              <UserMenu onNavigate={() => setOpen(false)} />
            ) : (
              <>
                <Button
                  className="rounded-xl border py-3"
                  onClick={() => {
                    navigate("/login");
                    setOpen(false);
                  }}
                  variant="outline"
                >
                  Sign In
                </Button>

                <Button
                  className="rounded-xl border py-3"
                  onClick={() => {
                    navigate("/signup");
                    setOpen(false);
                  }}
                  variant="default"
                >
                    Create Account
                </Button>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
