import React from "react";
import { Link } from "react-router-dom";
export default function AboutPage() {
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

      {/* Container */}
      <main className="mx-auto max-w-6xl px-4 md:px-6 pt-10 pb-20">
        {/* Header Panel */}
        <section className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.45)] overflow-hidden">
          <div className="p-6 md:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/20 bg-sky-500/10 px-3 py-1 text-[11px] text-sky-300 tracking-wide">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400 animate-pulse" />
              ABOUT SYSTEM
            </div>

            <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">
              SITRC <span className="text-sky-400">Hybrid Navigation</span>
            </h1>

            <p className="mt-3 text-sm md:text-base text-slate-300/70 leading-relaxed max-w-2xl">
              A production-ready campus navigation platform designed for real-world
              constraints. It combines outdoor GPS routing with structured indoor
              graph navigation while maintaining offline resilience and consistent UX.
            </p>
          </div>

          {/* Metrics Strip */}
          <div className="border-t border-white/10 bg-black/20 px-6 py-5 md:px-10">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <Stat label="Architecture" value="Hybrid Graph" />
              <Stat label="Routing" value="Dijkstra Optimized" />
              <Stat label="PWA Mode" value="Offline Ready" accent />
              <Stat label="Deployment" value="Web + Mobile" />
            </div>
          </div>
        </section>

        {/* Content Grid */}
        <section className="mt-8 grid gap-6 md:grid-cols-2">
          {/* Left Panel */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
            <h2 className="text-xl font-semibold">System Design Principles</h2>

            <ul className="mt-4 space-y-4 text-sm text-slate-300/70 leading-relaxed">
              <li className="flex gap-3">
                <Icon name="route" />
                Deterministic routing with versioned indoor graphs.
              </li>
              <li className="flex gap-3">
                <Icon name="cloud_off" />
                Offline-first caching strategy for core assets.
              </li>
              <li className="flex gap-3">
                <Icon name="qr_code_scanner" />
                QR anchors to reduce indoor drift and improve accuracy.
              </li>
              <li className="flex gap-3">
                <Icon name="security" />
                Minimal telemetry and privacy-conscious design.
              </li>
            </ul>
          </div>

          {/* Right Panel */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
            <h2 className="text-xl font-semibold">Operational Model</h2>

            <p className="mt-4 text-sm text-slate-300/70 leading-relaxed">
              The system supports dynamic graph updates, multi-floor navigation,
              and fallback logic when GPS signals degrade. Designed for
              scalability, maintainability, and predictable UX across devices.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <MiniBox title="Indoor Points" value="100+" />
              <MiniBox title="Buildings" value="1 building 5+ Blocks" />
              <MiniBox title="Campus Area" value="45 Acres" />
              <MiniBox title="Status" value="Active" accent />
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

/* ----------------- Internal UI ----------------- */

function Stat({ label, value, accent }) {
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

function MiniBox({ title, value, accent }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl text-center">
      <div className="text-xs text-slate-300/60">{title}</div>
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

function Icon({ name }) {
  return (
    <span className="material-symbols-outlined text-sky-300 text-[18px] mt-[2px]">
      {name}
    </span>
  );
}