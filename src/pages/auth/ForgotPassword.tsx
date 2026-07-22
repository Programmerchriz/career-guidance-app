import { motion } from "framer-motion";
import AuthLayout from "@/components/auth/AuthLayout";

import { ForgotPasswordForm } from "@neondatabase/auth-ui";

import { neonLocalization } from "@/lib/neonLocalization";

export default function ForgotPassword() {
  return (
    <AuthLayout
      reset
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8 text-center">
          <h1 className="font-heading text-3xl font-bold">
            Reset your password
          </h1>

          <p className="mt-3 text-muted-foreground">
            We'll send you a reset link.
          </p>
        </div>

        <ForgotPasswordForm localization={neonLocalization} />
      </motion.div>
    </AuthLayout>
  );
}
