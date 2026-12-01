import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthForm from "./AuthForm.jsx";
import { registerUser } from "./authApi.js";
import { setAuthSession } from "./authStorage.js";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const result = await registerUser(form);
      setAuthSession(result);
      navigate("/auth/dashboard", { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to register");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthForm
      title="Register"
      subtitle="Create a browser-stored account. Admin is seeded locally."
      fields={[
        { name: "name", label: "Name", type: "text", placeholder: "Your name" },
        { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
        { name: "password", label: "Password", type: "password", placeholder: "At least 6 characters" },
      ]}
      values={form}
      onChange={(event) => setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }))}
      onSubmit={handleSubmit}
      submitLabel="Register"
      loading={loading}
      error={error}
      footer={
        <>
          Already have an account? <Link to="/auth/login">Login</Link>
        </>
      }
    />
  );
}
