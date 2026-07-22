import { motion } from "framer-motion";

export default function AuthBranding() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      className="hidden flex-col justify-center lg:flex"
    >
      <h1 className="font-heading text-6xl font-bold leading-tight">
        Build Your
        <span className="text-primary"> Future</span>
      </h1>

      <p className="mt-8 max-w-xl text-lg text-muted-foreground">
        AI-powered career guidance that helps you discover your ideal
        profession, develop the right skills, and confidently plan your future.
      </p>
    </motion.div>
  );
}
