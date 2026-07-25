import { Navigate, Outlet } from "react-router-dom";

import Loading from "@/components/shared/Loading";
import { useAuth } from "@/hooks/useAuth";

export default function GuestRoute() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <Loading />;
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
