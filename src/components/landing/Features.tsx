import { motion } from "framer-motion";
import Section from "@/components/shared/Section";
import FeatureCard from "./FeatureCard";

import {
  BrainCircuit,
  Target,
  GraduationCap,
  TrendingUp,
  BookOpen,
  Briefcase,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI Career Matching",
    description:
      "Receive intelligent career recommendations based on your personality, interests, strengths, and goals.",
  },
  {
    icon: Target,
    title: "Career Assessments",
    description:
      "Complete interactive assessments that uncover your ideal career direction.",
  },
  {
    icon: GraduationCap,
    title: "Learning Roadmaps",
    description:
      "Discover the exact skills, certifications, and education required to succeed.",
  },
  {
    icon: TrendingUp,
    title: "Career Insights",
    description:
      "Explore salary expectations, demand, growth trends, and future opportunities.",
  },
  {
    icon: BookOpen,
    title: "Learning Resources",
    description:
      "Access curated resources that help you prepare for your chosen career.",
  },
  {
    icon: Briefcase,
    title: "Personal Dashboard",
    description:
      "Track assessments, saved careers, and your progress in one place.",
  },
];

export default function Features() {
  return (
    <Section id="features" className="py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="font-semibold text-primary">FEATURES</p>

        <h2 className="mt-4 text-4xl font-bold">
          Everything You Need To Build Your Future
        </h2>

        <p className="mt-6 text-lg text-muted-foreground">
          AI-powered guidance combined with real career insights to help you
          make confident decisions.
        </p>
      </motion.div>

      <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature, index) => (
          <FeatureCard key={feature.title} {...feature} index={index} />
        ))}
      </div>
    </Section>
  );
}
