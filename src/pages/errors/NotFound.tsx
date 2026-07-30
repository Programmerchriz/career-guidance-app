import { motion } from "framer-motion";
import { ArrowLeft, Compass } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[calc(100vh-5rem)] items-center justify-center overflow-hidden px-6">
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 max-w-xl text-center"
      >
        <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
          <Compass className="h-12 w-12 text-primary" />
        </div>

        <h1 className="font-heading text-7xl font-extrabold">404</h1>

        <h2 className="mt-4 text-3xl font-bold">
          You're off your career path.
        </h2>

        <p className="mt-6 text-lg text-muted-foreground">
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back to discovering your ideal career.
        </p>

        <Button size="lg" className="mt-10 rounded-xl px-8">
          <Link className="flex items-center" to="/dashboard">
            <ArrowLeft className="mr-2 h-5 w-5" />
            Home
          </Link>
        </Button>
      </motion.div>
    </main>
  );
}
