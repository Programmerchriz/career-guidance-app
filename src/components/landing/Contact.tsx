import { useAuth } from "@/hooks/useAuth";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import Section from "@/components/shared/Section";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Contact() {
  const { user } = useAuth();
  const isAuthenticated = !!user;

  return (
    <Section id="contact" className="py-28">
      <motion.div
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.3 }}
        viewport={{ once: true }}
        className="rounded-4xl border bg-card p-12 text-center shadow-lg"
      >
        <p className="font-semibold text-primary">GET STARTED</p>

        <h2 className="mt-4 font-heading text-4xl font-bold">
          Start Discovering Your Ideal Career Today
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Complete your assessment and receive personalized career
          recommendations, learning paths, and actionable insights.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.96 }}>
            { isAuthenticated ? (
              <Button size="lg" className="px-10 py-6 text-lg">
                <Link className="flex items-center" to="/dashboard">
                  Dashboard
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            ) : (
              <Button size="lg" className="px-10 py-6 text-lg">
                <Link className="flex items-center" to="/signup">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            )}
          </motion.div>

          {/* <Button variant="outline" size="lg">
            Learn More
          </Button> */}
        </div>
      </motion.div>
    </Section>
  );
}
