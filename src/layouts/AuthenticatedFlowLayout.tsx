import { Outlet } from "react-router-dom";

import DashboardTopbar from "@/components/dashboard/DashboardTopbar";

export default function AuthenticatedFlowLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <DashboardTopbar />

      <main className="min-h-[calc(100vh-4rem)]">
        <Outlet />
      </main>
    </div>
  );
}