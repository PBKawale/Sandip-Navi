import { Navigate } from "react-router-dom";
import AuthShell from "./AuthShell.jsx";
import DashboardPage from "./DashboardPage.jsx";
import LoginPage from "./LoginPage.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import RegisterPage from "./RegisterPage.jsx";

export const authRoutes = [
  {
    path: "/auth",
    element: <AuthShell />,
    children: [
      { index: true, element: <Navigate to="/auth/login" replace /> },
      { path: "login", element: <LoginPage /> },
      { path: "register", element: <RegisterPage /> },
      {
        path: "dashboard",
        element: (
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "admin",
        element: (
          <ProtectedRoute role="admin">
            <DashboardPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
];

export { AuthShell, DashboardPage, LoginPage, RegisterPage, ProtectedRoute };
