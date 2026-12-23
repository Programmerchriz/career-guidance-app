import { motion } from "framer-motion";
import { SignInForm } from "@neondatabase/auth-ui";
import { neonLocalization } from "@/lib/neonLocalization";

import { Link } from "react-router-dom";

import AuthLayout from "@/components/auth/AuthLayout";

export default function Login() {
  return (
    <AuthLayout
      reset={false}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8 text-center">
          <h1 className="font-heading text-3xl font-bold">Welcome Back</h1>

          <p className="mt-3 text-muted-foreground">
            Continue your career journey.
          </p>
        </div>

        <SignInForm
          localization={neonLocalization}
        />

        <p className="mt-6 text-center text-sm text-muted-foreground">
          New here?{" "}
          <Link
            to="/signup"
            className="font-medium text-primary hover:underline"
          >
            Create an account
          </Link>
        </p>
      </motion.div>
    </AuthLayout>
  );
}
