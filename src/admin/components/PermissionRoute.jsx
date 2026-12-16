import { Navigate } from "react-router-dom";

import { useAuth } from "../context/auth";
import { hasPermission } from "../config/permissions";
import AccessDenied from "./AccessDenied";

export default function PermissionRoute({
  permission,
  children,
}) {
  const { admin, loading } = useAuth();

  if (loading) {
    return (
      <div
        role="status"
        className="p-8 text-center text-sm text-slate-500"
      >
        Checking permissions...
      </div>
    );
  }

  if (!admin) {
    return <Navigate to="/login" replace />;
  }

  if (!hasPermission(admin, permission)) {
    return <AccessDenied />;
  }

  return children;
}
