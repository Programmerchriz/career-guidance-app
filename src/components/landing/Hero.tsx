import { useAuth } from "@/hooks/useAuth";
import { motion } from "framer-motion";
import { ArrowRight, Users, BrainCircuit } from "lucide-react";

import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import Section from "@/components/shared/Section";

export default function Hero() {
  const { user } = useAuth();
  const isAuthenticated = !!user;

  return (
    <Section
      className="relative overflow-hidden py-20 lg:py-28"
    >
      <div className="grid items-center gap-16 lg:grid-cols-2">
        {/* Left */}

        <div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* <div
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm text-primary"
            >
              <Sparkles className="h-4 w-4" />
              AI Powered Career Guidance
            </div> */}

            <h1
              className=" text-5xl font-extrabold leading-tight tracking-tight lg:text-7xl"
            >
              Discover The Career
              <span className="text-primary"> Meant For you</span>
            </h1>

            <p
              className=" mt-6 max-w-xl text-lg leading-8 text-muted-foreground"
            >
              Complete an AI-powered assessment and receive personalized career
              recommendations, learning paths, and professional insights
              tailored to your strengths.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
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

            <div className="mt-12 flex flex-wrap gap-8">
              <div className="flex items-center gap-3">
                <BrainCircuit className="text-primary" />

                <div>
                  <p className="font-semibold">AI Matching</p>

                  <p className="text-sm text-muted-foreground">
                    Personalized recommendations
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Users className="text-primary" />

                <div>
                  <p className="font-semibold">Career Paths</p>

                  <p className="text-sm text-muted-foreground">
                    Explore multiple professions
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right */}

        <motion.div
          initial={{ y: 25, scale: 1 }}
          whileHover={{
            scale: 1.03,
            // y: 50,
            rotate: .3,
          }}
          className="relative"
        >
          <div
            className="rounded-3xl border bg-card p-4 shadow-xl"
          >
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              whileHover={{ scale: 1.02, rotate: 0.3 }}
            >
            <img
              src="/images/hero-dashboard-dark-2.jpg"
              alt="Career Dashboard"
              className="hidden w-full rounded-2xl dark:block"
            />

            <img
              src="/images/hero-dashboard.jpg"
              alt="Career Dashboard"
              className="block w-full rounded-2xl dark:hidden"
            />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Background */}

      <motion.div
        animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
      />

      <motion.div
        animate={{ x: [0, -20, 0], y: [0, 15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
      />
    </Section>
  );
}
