import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";

import {
  Card,
  // CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// interface AssessmentSuccessProps {
//   assessmentId: string;
// }

export default function AssessmentSuccess() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.97,
        y: 16,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
    >
      <Card className="mx-auto max-w-2xl border border-border/60 text-center shadow-lg shadow-foreground/5">
        <CardHeader className="items-center space-y-4">
          <div className="flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
            <BadgeCheck className="size-8" />
          </div>

          <div className="space-y-2">
            <CardTitle className="text-2xl sm:text-3xl">
              Assessment submitted
            </CardTitle>

            <CardDescription className="mx-auto max-w-lg leading-relaxed">
              Your responses have been saved successfully. The recommendation
              pipeline will process them in the next phase.
            </CardDescription>
          </div>
        </CardHeader>

        {/* <CardContent>
          <p className="text-xs text-muted-foreground">
            Assessment reference: {assessmentId}
          </p>
        </CardContent> */}

        <CardFooter className="justify-center">
          <Button type="button" size="lg" onClick={() => navigate("/")}>
            Continue
            <ArrowRight data-icon="inline-end" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
