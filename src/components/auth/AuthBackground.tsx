import { motion } from "framer-motion";

export default function AuthBackground() {
  return (
    <>
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="absolute -top-36 -left-36 h-96 w-96 rounded-full bg-primary/15 blur-3xl"
      />

      <motion.div
        animate={{
          scale: [1.15, 1, 1.15],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
        }}
        className="absolute -bottom-36 -right-36 h-96 w-96 rounded-full bg-primary/15 blur-3xl"
      />
    </>
  );
}
