import { Outlet } from "react-router-dom";

import Footer from "@/components/landing/Footer";
import Navbar from "@/components/shared/Navbar/Navbar";

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
