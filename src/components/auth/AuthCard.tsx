import { ReactNode } from "react";
import { motion } from "framer-motion";

interface Props {
  children: ReactNode;
}

export default function AuthCard({ children }: Props) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
      }}
      className="w-full max-w-md rounded-4xl border bg-card/80 p-8 shadow-xl backdrop-blur-xl"
    >
      {children}
    </motion.div>
  );
}
