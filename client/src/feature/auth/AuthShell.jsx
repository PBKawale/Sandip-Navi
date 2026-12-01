import { Link, Outlet } from "react-router-dom";

const shellStyles = {
  minHeight: "100vh",
  background:
    "radial-gradient(circle at top, rgba(245, 158, 11, 0.12), transparent 28%), linear-gradient(180deg, #0f172a 0%, #111827 52%, #020617 100%)",
  color: "#e5e7eb",
  padding: "32px 20px",
};

const cardStyles = {
  maxWidth: 1120,
  margin: "0 auto",
  borderRadius: 24,
  border: "1px solid rgba(255,255,255,0.08)",
  background: "rgba(15, 23, 42, 0.82)",
  boxShadow: "0 24px 80px rgba(2, 6, 23, 0.45)",
  overflow: "hidden",
};

const topStyles = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 16,
  padding: "20px 24px",
  borderBottom: "1px solid rgba(255,255,255,0.08)",
};

const navStyles = {
  display: "flex",
  gap: 12,
  flexWrap: "wrap",
};

const linkStyles = {
  color: "#f8fafc",
  textDecoration: "none",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 999,
  padding: "8px 14px",
  background: "rgba(255,255,255,0.04)",
};

export default function AuthShell() {
  return (
    <div style={shellStyles}>
      <div style={cardStyles}>
        <div style={topStyles}>
          <div>
            <div style={{ fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "#fbbf24" }}>
              Auth
            </div>
            <h1 style={{ margin: "6px 0 0", fontSize: 24 }}>User and admin access</h1>
          </div>
          <nav style={navStyles}>
            <Link style={linkStyles} to="/auth/login">
              Login
            </Link>
            <Link style={linkStyles} to="/auth/register">
              Register
            </Link>
            <Link style={linkStyles} to="/auth/dashboard">
              Dashboard
            </Link>
          </nav>
        </div>
        <Outlet />
      </div>
    </div>
  );
}
