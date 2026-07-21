import { motion } from "framer-motion";

import Section from "@/components/shared/Section";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How does Career Compass recommend careers?",
    answer:
      "Career Compass analyzes your interests, strengths, personality traits, and goals to recommend careers that best align with your profile.",
  },
  {
    question: "Is the assessment free?",
    answer:
      "Yes. The complete career assessment and your personalized recommendations are available at no cost.",
  },
  {
    question: "Can I save my recommended careers?",
    answer:
      "Absolutely. After creating an account, you can save careers, revisit previous assessments, and monitor your progress over time.",
  },
  {
    question: "How accurate are the recommendations?",
    answer:
      "Recommendations are generated using a structured scoring system designed to provide relevant career suggestions based on your assessment responses.",
  },
  {
    question: "Can I retake the assessment?",
    answer:
      "Yes. As your interests and skills evolve, you can retake the assessment to receive updated recommendations.",
  },
];
export default function FAQ() {
  return (
    <Section id="faq" className="py-28">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="font-semibold text-primary">FAQ</p>

        <h2 className="mt-4 font-heading text-4xl font-bold">
          Frequently Asked Questions
        </h2>

        <p className="mt-6 text-lg text-muted-foreground">
          Everything you need to know before taking your career assessment.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mx-auto mt-16 max-w-4xl"
      >
        <Accordion className="w-full">
          {faqs.map((faq) => (
            <AccordionItem key={faq.question}>
              <AccordionTrigger className="text-left text-lg">
                {faq.question}
              </AccordionTrigger>

              <AccordionContent className="leading-7 text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </Section>
  );
}
