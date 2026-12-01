import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  clearAuthSession,
  getAuthToken,
  getAuthUser,
  setAuthSession,
} from "./authStorage.js";
import {
  createMyData,
  fetchAdminData,
  fetchAdminUsers,
  fetchCurrentUser,
  fetchMyData,
} from "./authApi.js";

export default function DashboardPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => getAuthUser());
  const [token] = useState(() => getAuthToken());
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [myData, setMyData] = useState([]);
  const [users, setUsers] = useState([]);
  const [adminData, setAdminData] = useState([]);
  const [note, setNote] = useState({ title: "", content: "" });

  useEffect(() => {
    async function syncUser() {
      if (!token) {
        navigate("/auth/login", { replace: true });
        return;
      }

      try {
        const result = await fetchCurrentUser(token);
        setUser(result.user);
        setAuthSession({ token, user: result.user });

        const dataResult = await fetchMyData(token);
        setMyData(dataResult.data || []);

        if (result.user?.role === "admin") {
          const usersResult = await fetchAdminUsers(token);
          const adminDataResult = await fetchAdminData(token);
          setUsers(usersResult.users || []);
          setAdminData(adminDataResult.data || []);
        }
      } catch (err) {
        clearAuthSession();
        navigate("/auth/login", { replace: true });
        setError(err instanceof Error ? err.message : "Session expired");
      }
    }

    syncUser();
  }, [navigate, token]);

  async function handleCreateData(event) {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      const result = await createMyData(token, {
        title: note.title,
        content: note.content,
      });
      setMessage(result.message);
      setNote({ title: "", content: "" });
      const refreshed = await fetchMyData(token);
      setMyData(refreshed.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save data");
    }
  }

  function handleLogout() {
    clearAuthSession();
    navigate("/auth/login", { replace: true });
  }

  if (!user) {
    return null;
  }

  return (
    <div style={{ padding: "28px 24px 36px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <div>
          <div style={{ color: "#fbbf24", fontSize: 12, letterSpacing: 2, textTransform: "uppercase" }}>
            Dashboard
          </div>
          <h2 style={{ margin: "8px 0 0", fontSize: 28 }}>
            {user.name} <span style={{ color: "#94a3b8", fontSize: 18 }}>({user.role})</span>
          </h2>
          <div style={{ color: "#94a3b8", marginTop: 6 }}>{user.email}</div>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link style={pillLink} to="/auth/login">
            Login
          </Link>
          <Link style={pillLink} to="/auth/register">
            Register
          </Link>
          <button type="button" onClick={handleLogout} style={logoutButton}>
            Logout
          </button>
        </div>
      </div>

      {error ? <div style={noticeError}>{error}</div> : null}
      {message ? <div style={noticeSuccess}>{message}</div> : null}

      <div style={gridStyles}>
        <section style={panelStyles}>
          <h3 style={panelTitle}>My Data</h3>
          <form onSubmit={handleCreateData} style={{ display: "grid", gap: 12, marginBottom: 18 }}>
            <input
              value={note.title}
              onChange={(event) => setNote((prev) => ({ ...prev, title: event.target.value }))}
              placeholder="Title"
              style={inputStyles}
            />
            <textarea
              value={note.content}
              onChange={(event) => setNote((prev) => ({ ...prev, content: event.target.value }))}
              placeholder="Content"
              rows={4}
              style={inputStyles}
            />
            <button type="submit" style={buttonStyles}>
              Save Data
            </button>
          </form>
          <div style={listStyles}>
            {myData.length ? (
              myData.map((entry) => (
                <article key={entry.id} style={itemCard}>
                  <div style={{ fontWeight: 700 }}>{entry.title}</div>
                  <div style={{ color: "#94a3b8", marginTop: 6, whiteSpace: "pre-wrap" }}>
                    {typeof entry.content === "string" ? entry.content : JSON.stringify(entry.content)}
                  </div>
                </article>
              ))
            ) : (
              <div style={{ color: "#94a3b8" }}>No data saved yet.</div>
            )}
          </div>
        </section>

        <section style={panelStyles}>
          <h3 style={panelTitle}>Admin View</h3>
          {user.role === "admin" ? (
            <>
              <div style={sectionLabel}>Users</div>
              <div style={listStyles}>
                {users.length ? (
                  users.map((entry) => (
                    <article key={entry.id} style={itemCard}>
                      <div style={{ fontWeight: 700 }}>{entry.name}</div>
                      <div style={{ color: "#94a3b8", marginTop: 6 }}>
                        {entry.email} · {entry.role}
                      </div>
                    </article>
                  ))
                ) : (
                  <div style={{ color: "#94a3b8" }}>No users found.</div>
                )}
              </div>

              <div style={{ ...sectionLabel, marginTop: 20 }}>All Data</div>
              <div style={listStyles}>
                {adminData.length ? (
                  adminData.map((entry) => (
                    <article key={entry.id} style={itemCard}>
                      <div style={{ fontWeight: 700 }}>{entry.title}</div>
                      <div style={{ color: "#94a3b8", marginTop: 6 }}>
                        Owner: {entry.user?.name || entry.userId}
                      </div>
                    </article>
                  ))
                ) : (
                  <div style={{ color: "#94a3b8" }}>No records found.</div>
                )}
              </div>
            </>
          ) : (
            <div style={{ color: "#94a3b8" }}>
              Admin-only data is hidden for regular users.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

const gridStyles = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: 18,
};

const panelStyles = {
  padding: 20,
  borderRadius: 20,
  border: "1px solid rgba(255,255,255,0.08)",
  background: "rgba(15, 23, 42, 0.72)",
};

const panelTitle = {
  margin: "0 0 16px",
  fontSize: 20,
};

const listStyles = {
  display: "grid",
  gap: 12,
};

const itemCard = {
  borderRadius: 16,
  padding: 14,
  background: "rgba(255,255,255,0.04)",
  border: "1px solid rgba(255,255,255,0.07)",
};

const inputStyles = {
  borderRadius: 14,
  border: "1px solid rgba(255,255,255,0.1)",
  background: "rgba(15, 23, 42, 0.75)",
  color: "#f8fafc",
  padding: "12px 14px",
  outline: "none",
  width: "100%",
};

const buttonStyles = {
  border: "none",
  borderRadius: 14,
  padding: "12px 16px",
  background: "linear-gradient(135deg, #f59e0b, #ea580c)",
  color: "#0f172a",
  fontWeight: 700,
  cursor: "pointer",
};

const sectionLabel = {
  color: "#fbbf24",
  fontSize: 12,
  letterSpacing: 1.5,
  textTransform: "uppercase",
  marginBottom: 10,
};

const pillLink = {
  textDecoration: "none",
  color: "#e5e7eb",
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 999,
  padding: "10px 14px",
  background: "rgba(255,255,255,0.04)",
};

const logoutButton = {
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 999,
  padding: "10px 14px",
  background: "rgba(239, 68, 68, 0.14)",
  color: "#fecaca",
  cursor: "pointer",
};

const noticeError = {
  marginBottom: 18,
  padding: "12px 14px",
  borderRadius: 14,
  background: "rgba(239, 68, 68, 0.12)",
  border: "1px solid rgba(239, 68, 68, 0.24)",
  color: "#fecaca",
};

const noticeSuccess = {
  marginBottom: 18,
  padding: "12px 14px",
  borderRadius: 14,
  background: "rgba(34, 197, 94, 0.12)",
  border: "1px solid rgba(34, 197, 94, 0.24)",
  color: "#bbf7d0",
};
