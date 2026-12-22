import { useEffect, useState } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getAdminProfile } from "../api/auth";
import { clearAdminToken } from "../api/authToken";
import PageLoader from "../shared/components/PageLoader";

interface ProtectedRouteProps {
  redirectPath?: string;
}

type AuthState = "checking" | "authenticated" | "unauthenticated";

export default function ProtectedRouter({
  redirectPath = "/admin",
}: ProtectedRouteProps) {
  const [authState, setAuthState] = useState<AuthState>("checking");
  const location = useLocation();

  useEffect(() => {
    let cancelled = false;
    clearAdminToken();

    getAdminProfile({ skipAuth: true })
      .then((res) => {
        if (cancelled) return;
        setAuthState(res?.data ? "authenticated" : "unauthenticated");
      })
      .catch(() => {
        if (cancelled) return;
        setAuthState("unauthenticated");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (authState === "checking") {
    return <PageLoader />;
  }

  if (authState !== "authenticated") {
    return <Navigate to={redirectPath} state={{ from: location }} replace />;
  }

  return <Outlet />;
}
