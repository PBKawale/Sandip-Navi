import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "./AuthForm.jsx";
import { loginUser } from "./authApi.js";
import { setAuthSession } from "./authStorage.js";

export default function LoginPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await loginUser(form);
      setAuthSession(result);
      navigate("/auth/dashboard", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to login");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthForm
      title="Login"
      subtitle="Sign in with your browser-stored account."
      fields={[
        { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
        { name: "password", label: "Password", type: "password", placeholder: "Your password" },
      ]}
      values={form}
      onChange={(event) => setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }))}
      onSubmit={handleSubmit}
      submitLabel="Login"
      loading={loading}
      error={error}
      footer={
        <>
          No account? <Link to="/auth/register">Create one</Link>
        </>
      }
    />
  );
}
