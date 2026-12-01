import React from "react";
import { Link } from "react-router-dom";
export default function FeaturesPage() {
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
              FEATURES
            </div>

            <h1 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight">
              What you get with{" "}
              <span className="text-sky-400">SandipNav</span>
            </h1>

            <p className="mt-3 text-sm md:text-base text-slate-300/70 leading-relaxed max-w-2xl">
              A campus navigation stack designed for real conditions: mixed indoor/outdoor
              routing, intermittent connectivity, and operational updates without breaking users.
            </p>
          </div>

          {/* Quick stats */}
          <div className="border-t border-white/10 bg-black/20 px-6 py-5 md:px-10">
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <Stat label="Routing Core" value="Dijkstra Graph" />
              <Stat label="Mode" value="Indoor + Outdoor" />
              <Stat label="Offline" value="PWA Cache" accent />
              <Stat label="Updates" value="Graph Versioning" />
            </div>
          </div>
        </section>

        {/* Feature grid */}
        <section className="mt-8 grid gap-6 lg:grid-cols-3">
          <FeatureCard
            icon="route"
            title="Hybrid Routing"
            desc="Switch seamlessly between outdoor GPS routing and indoor graph routing. Keep the UI consistent regardless of mode."
            bullets={[
              "Outdoor: GPS + map tiles",
              "Indoor: floor graph + connectors",
              "Same UX: one route experience",
            ]}
          />

          <FeatureCard
            icon="cloud_off"
            title="Offline Capable"
            desc="Critical assets and routing metadata can be cached to keep navigation usable even with poor connectivity."
            bullets={[
              "Stale-while-revalidate",
              "Versioned cache keys",
              "Graceful offline messaging",
            ]}
          />

          <FeatureCard
            icon="layers"
            title="Multi-Floor Navigation"
            desc="Support stairs, elevators, and multiple floors with predictable transitions and clear step-by-step guidance."
            bullets={[
              "Floor transitions as edges",
              "Accessibility routing hooks",
              "Room-level destinations",
            ]}
          />

          <FeatureCard
            icon="qr_code_scanner"
            title="QR Anchors"
            desc="Use QR codes at known points to correct drift, speed up indoor alignment, and reduce user frustration."
            bullets={[
              "Fast re-localization",
              "Cheap infra, big reliability win",
              "Better than raw Wi-Fi guesses",
            ]}
          />

          <FeatureCard
            icon="near_me"
            title="Live Re-routing"
            desc="If a user deviates or signal quality drops, re-route safely without flicker or route ‘thrash’."
            bullets={[
              "Debounced recompute",
              "Hysteresis to prevent jitter",
              "User-friendly recalculation UI",
            ]}
          />

          <FeatureCard
            icon="shield"
            title="Privacy & Safety"
            desc="Default to minimal data retention. Location should be treated as sensitive and protected end-to-end."
            bullets={[
              "Minimize location logging",
              "Opt-in analytics",
              "Secure transport by default",
            ]}
          />
        </section>

        {/* Ops + reliability panel */}
        <section className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
            <div>
              <h2 className="text-xl md:text-2xl font-semibold">
                Reliability defaults (the non-negotiables)
              </h2>
              <p className="mt-2 text-sm text-slate-300/70 leading-relaxed max-w-2xl">
                Most “navigation” apps fail on edge cases: stale indoor maps, weak networks,
                and unstable location. These defaults prevent production pain.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-300 tracking-wide">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              PROD-FRIENDLY
            </div>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            <ChecklistItem
              icon="folder"
              title="Versioned indoor graphs"
              desc="Never overwrite silently. Ship v1/v2 and migrate safely."
            />
            <ChecklistItem
              icon="wifi_off"
              title="Offline-safe UX"
              desc="Fail closed with clear messaging; don’t crash routes on missing data."
            />
            <ChecklistItem
              icon="sync"
              title="Debounced re-routing"
              desc="Prevent route thrash when GPS/indoor signals jitter."
            />
            <ChecklistItem
              icon="monitoring"
              title="Observability hooks"
              desc="Track route failures, cache misses, and UX drop-offs."
            />
          </div>
        </section>

        {/* CTAs */}
        <section className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/map"
            className="rounded-2xl border border-sky-500/25 bg-sky-500/15 px-6 py-3 text-sm font-semibold transition hover:bg-sky-500/20 text-center"
          >
            Open Map
          </Link>
          <Link
            to="/about"
            className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-semibold transition hover:bg-white/[0.05] text-center"
          >
            About
          </Link>
          <Link
            to="/"
            className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-semibold transition hover:bg-white/[0.05] text-center"
          >
            Back to Home
          </Link>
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

function FeatureCard({ icon, title, desc, bullets = [] }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl p-6 shadow-[0_18px_50px_rgba(0,0,0,0.35)] transition hover:bg-white/[0.05]">
      <div className="flex items-center gap-3">
        <div className="grid h-15 w-[140px] place-items-center rounded-2xl border border-white/10 bg-white/5 text-sky-300">
          <span className="material-symbols-outlined text-[20px]">{icon}</span>
        </div>
        <div className="min-w-0">
          <div className="text-lg font-semibold">{title}</div>
          <p className="mt-2 text-sm text-slate-300/70 leading-relaxed">
            {desc}
          </p>
        </div>
      </div>

      {bullets.length > 0 && (
        <ul className="mt-4 ml-14 space-y-2 text-xs text-slate-300/70">
          {bullets.map((b, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="mt-[2px] h-1.5 w-1.5 rounded-full bg-sky-400/70 shrink-0" />
              <span className="leading-relaxed">{b}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ChecklistItem({ icon, title, desc }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-xl">
      <div className="flex items-start gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-emerald-300">
          <span className="material-symbols-outlined text-[18px]">{icon}</span>
        </div>
        <div>
          <div className="text-sm font-semibold">{title}</div>
          <div className="mt-1 text-xs text-slate-300/70 leading-relaxed">
            {desc}
          </div>
        </div>
      </div>
    </div>
  );
}