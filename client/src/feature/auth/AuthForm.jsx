export default function AuthForm({
  title,
  subtitle,
  fields,
  values,
  onChange,
  onSubmit,
  submitLabel,
  footer,
  error,
  loading = false,
}) {
  return (
    <form
      onSubmit={onSubmit}
      style={{
        display: "grid",
        gap: 16,
        maxWidth: 520,
        margin: "0 auto",
        padding: "32px 24px 36px",
      }}
    >
      <div>
        <h2 style={{ margin: 0, fontSize: 30 }}>{title}</h2>
        <p style={{ margin: "8px 0 0", color: "#94a3b8" }}>{subtitle}</p>
      </div>

      {error ? (
        <div
          style={{
            padding: "12px 14px",
            borderRadius: 14,
            background: "rgba(239, 68, 68, 0.12)",
            border: "1px solid rgba(239, 68, 68, 0.24)",
            color: "#fecaca",
          }}
        >
          {error}
        </div>
      ) : null}

      <div style={{ display: "grid", gap: 14 }}>
        {fields.map((field) => (
          <label key={field.name} style={{ display: "grid", gap: 8 }}>
            <span style={{ fontSize: 14, color: "#cbd5e1" }}>{field.label}</span>
            {field.type === "textarea" ? (
              <textarea
                name={field.name}
                value={values[field.name]}
                onChange={onChange}
                rows={field.rows || 4}
                placeholder={field.placeholder}
                style={inputStyles}
              />
            ) : (
              <input
                name={field.name}
                type={field.type}
                value={values[field.name]}
                onChange={onChange}
                placeholder={field.placeholder}
                style={inputStyles}
              />
            )}
          </label>
        ))}
      </div>

      <button type="submit" disabled={loading} style={buttonStyles}>
        {loading ? "Please wait..." : submitLabel}
      </button>

      {footer ? <div style={{ fontSize: 14, color: "#94a3b8" }}>{footer}</div> : null}
    </form>
  );
}

const inputStyles = {
  width: "100%",
  borderRadius: 14,
  border: "1px solid rgba(255,255,255,0.1)",
  background: "rgba(15, 23, 42, 0.75)",
  color: "#f8fafc",
  padding: "14px 16px",
  outline: "none",
};

const buttonStyles = {
  border: "none",
  borderRadius: 14,
  padding: "14px 18px",
  background: "linear-gradient(135deg, #f59e0b, #ea580c)",
  color: "#0f172a",
  fontWeight: 700,
  cursor: "pointer",
};
