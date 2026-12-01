import { Navigate } from "react-router-dom";
import { getAuthToken, getAuthUser } from "./authStorage.js";

export default function ProtectedRoute({ children, role }) {
  const token = getAuthToken();
  const user = getAuthUser();

  if (!token || !user) {
    return <Navigate to="/auth/login" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/auth/dashboard" replace />;
  }

  return children;
}
