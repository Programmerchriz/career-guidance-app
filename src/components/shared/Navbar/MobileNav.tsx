import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

import NavLinks from "./NavLinks";
import ThemeToggle from "../ThemeToggle";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>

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

            <button className="rounded-xl border py-3">Sign In</button>

            <button className="rounded-xl bg-primary py-3 text-primary-foreground">
              Get Started
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
