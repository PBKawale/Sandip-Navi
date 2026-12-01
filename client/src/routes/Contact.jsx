import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState({ type: "idle", msg: "" });

  const errors = useMemo(() => {
    const e = {};
    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name) e.name = "Name is required.";
    else if (name.length < 2) e.name = "Name looks too short.";

    if (!email) e.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email.";

    if (!subject) e.subject = "Subject is required.";
    else if (subject.length < 3) e.subject = "Subject looks too short.";

    if (!message) e.message = "Message is required.";
    else if (message.length < 10) e.message = "Message should be at least 10 characters.";

    // Basic spam guardrails (client-side only)
    const combined = `${name} ${subject} ${message}`.toLowerCase();
    if (/(http(s)?:\/\/|www\.)/.test(combined) && message.length < 40) {
      e.message = "Please write a bit more detail (avoid link-only messages).";
    }

    return e;
  }, [form]);

  const isValid = Object.keys(errors).length === 0;

  const onChange = (key) => (ev) => {
    setStatus({ type: "idle", msg: "" });
    setForm((p) => ({ ...p, [key]: ev.target.value }));
  };

  const onBlur = (key) => () => setTouched((p) => ({ ...p, [key]: true }));

  const submit = async (ev) => {
    ev.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });

    if (!isValid) {
      setStatus({ type: "error", msg: "Fix the highlighted fields." });
      return;
    }

    // No backend assumed. Use mailto (reliable fallback).
    const mailTo = buildMailto({
      to: "support@sandipnav.local", // change to your real email
      subject: `[SandipNav] ${form.subject.trim()}`,
      body: [
        `Name: ${form.name.trim()}`,
        `Email: ${form.email.trim()}`,
        "",
        form.message.trim(),
      ].join("\n"),
    });

    // Prefer opening mail client. If blocked, still show info.
    window.location.href = mailTo;

    setStatus({ type: "success", msg: "Opening your mail app… If it doesn’t open, copy the message below." });
  };

  const copyPayload = async () => {
    const payload = [
      `Name: ${form.name.trim() || "-"}`,
      `Email: ${form.email.trim() || "-"}`,
      `Subject: ${form.subject.trim() || "-"}`,
      "",
      form.message.trim() || "-",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(payload);
      setStatus({ type: "success", msg: "Copied message to clipboard." });
    } catch {
      setStatus({ type: "error", msg: "Clipboard blocked by browser. Select and copy manually." });
    }
  };

  return (
    <div
      className={[
        "relative isolate min-h-screen w-full overflow-x-hidden",
        "bg-[#050A12] text-slate-100 antialiased font-sans",
        "selection:bg-sky-500/30 selection:text-white",
      ].join(" ")}
    >
      {/* Background FX */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 -top-40 h-[520px] bg-[radial-gradient(closest-side,rgba(56,189,248,0.16),rgba(2,6,23,0))] blur-3xl" />
        <div className="absolute -left-32 top-32 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(14,165,233,0.14),rgba(0,0,0,0)_70%)] blur-3xl opacity-80" />
        <div className="absolute -right-32 top-72 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.12),rgba(0,0,0,0)_70%)] blur-3xl opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:22px_22px] opacity-[0.05]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/30 to-black/60" />
      </div>

      <main className="mx-auto max-w-6xl px-4 md:px-6 pt-10 pb-20">
        {/* Header */}
        <section className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.45)] overflow-hidden">
          <div className="p-6 md:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-[11px] text-sky-300 tracking-wide">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
              CONTACT
            </div>

            <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">
              Get in touch with{" "}
              <span className="text-sky-400">SandipNav</span>
            </h1>

            <p className="mt-3 text-sm md:text-base text-slate-300/70 leading-relaxed max-w-2xl">
              Share feedback, report issues, or request features. This page uses a safe
              mail-client fallback so it works even without a backend.
            </p>
          </div>

          <div className="border-t border-white/10 bg-black/20 px-6 py-5 md:px-10">
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
              <InfoStat label="Response SLA" value="24–48 hrs" />
              <InfoStat label="Channel" value="Email" />
              <InfoStat label="Status" value="Operational" accent />
              <InfoStat label="Security" value="No secrets in message" />
            </div>
          </div>
        </section>

        {/* Content grid */}
        <section className="mt-8 grid gap-6 lg:grid-cols-5">
          {/* Form */}
          <div className="lg:col-span-3 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl md:text-2xl font-semibold">Message</h2>
                <p className="mt-2 text-sm text-slate-300/70 leading-relaxed">
                  Keep it actionable: steps to reproduce, expected vs actual behavior, device/browser.
                </p>
              </div>

              <button
                type="button"
                onClick={copyPayload}
                className="shrink-0 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm font-semibold transition hover:bg-white/[0.05]"
              >
                Copy
              </button>
            </div>

            <form onSubmit={submit} className="mt-6 space-y-4">
              <Field
                label="Name"
                value={form.name}
                onChange={onChange("name")}
                onBlur={onBlur("name")}
                placeholder="Your name"
                error={touched.name ? errors.name : ""}
                autoComplete="name"
              />

              <Field
                label="Email"
                value={form.email}
                onChange={onChange("email")}
                onBlur={onBlur("email")}
                placeholder="you@example.com"
                error={touched.email ? errors.email : ""}
                inputMode="email"
                autoComplete="email"
              />

              <Field
                label="Subject"
                value={form.subject}
                onChange={onChange("subject")}
                onBlur={onBlur("subject")}
                placeholder="Bug report / Feature request / Feedback"
                error={touched.subject ? errors.subject : ""}
                autoComplete="off"
              />

              <TextArea
                label="Message"
                value={form.message}
                onChange={onChange("message")}
                onBlur={onBlur("message")}
                placeholder="Write your message…"
                error={touched.message ? errors.message : ""}
              />

              {status.type !== "idle" && (
                <div
                  className={[
                    "rounded-2xl border px-4 py-3 text-sm backdrop-blur-xl",
                    status.type === "success"
                      ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-200"
                      : "border-red-500/25 bg-red-500/10 text-red-200",
                  ].join(" ")}
                  role="status"
                >
                  {status.msg}
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between pt-1">
                <div className="text-xs text-slate-300/60">
                  Don’t include passwords, tokens, or private data.
                </div>

                <button
                  type="submit"
                  className={[
                    "rounded-2xl px-6 py-3 text-sm font-semibold transition",
                    isValid
                      ? "border border-sky-500/25 bg-sky-500/15 hover:bg-sky-500/20"
                      : "border border-white/10 bg-white/[0.03] opacity-60 cursor-not-allowed",
                  ].join(" ")}
                  disabled={!isValid}
                >
                  Send
                </button>
              </div>
            </form>
          </div>

          {/* Side panel */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
              <h3 className="text-lg font-semibold">Contact details</h3>

              <div className="mt-4 space-y-3 text-sm text-slate-300/70">
                <Row icon="mail" label="Email" value="support@sitrc-nav.local" />
                <Row icon="schedule" label="Hours" value="Mon–Sat, 9 AM–6 PM" />
                <Row icon="location_on" label="Campus" value="SITRC, Nashik" />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center text-sm font-semibold transition hover:bg-white/[0.05]"
                  href="mailto:support@sitrc-nav.local"
                >
                  Email
                </a>
                <a
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center text-sm font-semibold transition hover:bg-white/[0.05]"
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    alert("Support chat: in development...");
                  }}
                >
                  Chat
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
              <h3 className="text-lg font-semibold">When reporting a bug</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-300/70">
                <li className="flex gap-2">
                  <Dot /> Steps to reproduce (exact clicks).
                </li>
                <li className="flex gap-2">
                  <Dot /> Expected vs actual behavior.
                </li>
                <li className="flex gap-2">
                  <Dot /> Device + browser + OS.
                </li>
                <li className="flex gap-2">
                  <Dot /> Screenshot if possible (no sensitive info).
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
              <h3 className="text-lg font-semibold">Quick links</h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <a
                  href="/"
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center text-sm font-semibold transition hover:bg-white/[0.05]"
                >
                  Home
                </a>
                <a
                  href="/features"
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center text-sm font-semibold transition hover:bg-white/[0.05]"
                >
                  Features
                </a>
                <a
                  href="/about"
                  className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center text-sm font-semibold transition hover:bg-white/[0.05]"
                >
                  About
                </a>
                <a
                  href="/map"
                  className="rounded-2xl border border-sky-500/25 bg-sky-500/15 px-4 py-3 text-center text-sm font-semibold transition hover:bg-sky-500/20"
                >
                  Map
                </a>
              </div>
            </div>
          </div>
        </section>
         {/* CTA */}
        <section className="mt-10 text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4">
            <Link
              to="/map"
              className="rounded-2xl border border-sky-500/25 bg-sky-500/15 px-6 py-3 text-sm font-semibold transition hover:bg-sky-500/20"
            >
              Open Map
            </Link>

            <Link
              to="/"
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-semibold transition hover:bg-white/[0.05]"
            >
              Back to Home
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}

/* ----------------- helpers ----------------- */

function buildMailto({ to, subject, body }) {
  const qs = new URLSearchParams({
    subject: subject || "",
    body: body || "",
  });
  return `mailto:${encodeURIComponent(to)}?${qs.toString()}`;
}

function InfoStat({ label, value, accent }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl">
      <div className="text-[10px] uppercase tracking-wide text-slate-300/60">
        {label}
      </div>
      <div
        className={[
          "mt-1 text-sm font-semibold",
          accent ? "text-emerald-300" : "text-slate-100",
        ].join(" ")}
      >
        {value}
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  inputMode,
  autoComplete,
}) {
  return (
    <div>
      <label className="block text-sm font-semibold">{label}</label>
      <input
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        inputMode={inputMode}
        autoComplete={autoComplete}
        className={[
          "mt-2 w-full rounded-2xl border px-4 py-3 text-sm outline-none backdrop-blur-xl transition",
          "bg-white/[0.03] text-slate-100 placeholder:text-slate-400/60",
          error
            ? "border-red-500/30 focus:border-red-500/50"
            : "border-white/10 focus:border-sky-500/40",
        ].join(" ")}
      />
      {error && <div className="mt-2 text-xs text-red-200">{error}</div>}
    </div>
  );
}

function TextArea({ label, value, onChange, onBlur, placeholder, error }) {
  return (
    <div>
      <label className="block text-sm font-semibold">{label}</label>
      <textarea
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        rows={6}
        className={[
          "mt-2 w-full resize-none rounded-2xl border px-4 py-3 text-sm outline-none backdrop-blur-xl transition",
          "bg-white/[0.03] text-slate-100 placeholder:text-slate-400/60",
          error
            ? "border-red-500/30 focus:border-red-500/50"
            : "border-white/10 focus:border-sky-500/40",
        ].join(" ")}
      />
      {error && <div className="mt-2 text-xs text-red-200">{error}</div>}
    </div>
  );
}

function Row({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <span className="material-symbols-outlined text-sky-300 text-[18px] mt-[2px]">
        {icon}
      </span>
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-wide text-slate-300/50">
          {label}
        </div>
        <div className="text-sm text-slate-200/90 break-words">{value}</div>
      </div>
    </div>
  );
}

function Dot() {
  return <span className="mt-[7px] h-1.5 w-1.5 rounded-full bg-sky-400/70 shrink-0" />;
}