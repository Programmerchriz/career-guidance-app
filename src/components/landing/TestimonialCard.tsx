import { motion } from "framer-motion";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { Card, CardContent } from "@/components/ui/card";

interface Props {
  name: string;
  role: string;
  quote: string;
  initials: string;
  index: number;
}

export default function TestimonialCard({
  name,
  role,
  quote,
  initials,
  index,
}: Props) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.1,
      }}
    >
      <Card className="h-full">
        <CardContent className="space-y-6 p-7">
          <p className="italic text-muted-foreground">"{quote}"</p>

          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>

            <div>
              <h4 className="font-semibold">{name}</h4>

              <p className="text-sm text-muted-foreground">{role}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
