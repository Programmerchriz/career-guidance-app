import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
}

export default function FeatureCard({
  icon: Icon,
  title,
  description,
  index,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
      }}
    >
      <Card className="group h-full border-border/60 transition-all duration-300 hover:-translate-y-2 hover:border-primary/40 hover:shadow-xl">
        <CardContent className="space-y-5 p-7">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Icon className="h-7 w-7" />
          </div>

          <h3 className="text-xl font-semibold">{title}</h3>

          <p className="leading-7 text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
