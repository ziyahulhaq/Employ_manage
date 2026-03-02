import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const getHomeRouteByRole = (role) => {
  if (role === "admin") return "/admin-dashboard";
  return "/employee-dashboard";
};

const ProtectedRoute = ({ allowedRoles = [] }) => {
  const { isAuthenticated, loading, user } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <div className="rounded-xl bg-white px-6 py-4 text-slate-600 shadow">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/" replace />;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {
    return <Navigate to={getHomeRouteByRole(user.role)} replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
