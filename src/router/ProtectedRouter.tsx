import { Navigate, Outlet, useLocation } from "react-router-dom";
import { getAdminToken } from "../api/authToken";

interface ProtectedRouteProps {
  redirectPath?: string;
}

export default function ProtectedRouter({
  redirectPath = "/admin",
}: ProtectedRouteProps) {
  const token = getAdminToken();
  const location = useLocation();

  if (!token) {
    return <Navigate to={redirectPath} state={{ from: location }} replace />;
  }

  return <Outlet />;
}
