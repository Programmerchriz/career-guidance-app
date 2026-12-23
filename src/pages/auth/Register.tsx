import { motion } from "framer-motion";
import { SignUpForm } from "@neondatabase/auth-ui";
import { neonLocalization } from "@/lib/neonLocalization";

import { Link } from "react-router-dom";

import AuthLayout from "@/components/auth/AuthLayout";

export default function Register() {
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
          <h1 className="font-heading text-3xl font-bold">
            Create Your Account
          </h1>

          <p className="mt-3 text-muted-foreground">
            Let's discover the career that's right for you.
          </p>
        </div>

        <SignUpForm
          localization={neonLocalization}
        />

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-primary hover:underline"
          >
            Log in
          </Link>
        </p>
      </motion.div>
    </AuthLayout>
  );
}
