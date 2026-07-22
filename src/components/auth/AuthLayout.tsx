import { ReactNode } from "react";

import AuthBackground from "./AuthBackground";
import AuthBranding from "./AuthBranding";
import AuthCard from "./AuthCard";

interface Props {
  children?: ReactNode;
  reset: boolean;
}

export default function AuthLayout({
  children,
  reset,
}: Props) {
  return (
    <main className="relative flex min-h-screen overflow-hidden px-6">
      <AuthBackground />

      <div className={`relative z-10 mx-auto grid w-full max-w-7xl items-center gap-20 ${reset ? "lg:grid-cols-1" : "lg:grid-cols-2"} `}>
        { reset ? <></> : <AuthBranding />}

        <div className="flex justify-center py-16">
          <AuthCard>{children}</AuthCard>
        </div>
      </div>
    </main>
  );
}
