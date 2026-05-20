import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// Shows a full-screen loader while session is resolving.
// Redirects to /login if no session exists.
export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="flex flex-col items-center gap-4">
          <span className="loader" />
          <p className="text-sm text-text-muted font-medium">Loading…</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
