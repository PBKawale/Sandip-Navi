import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Footer({
  brand = "SandipNav",
  indoorPoints = "450+ Rooms",
  outdoorPoints = "12 Blocks",
  note = "Don’t log precise location by default. Treat it as sensitive data.",
}) {
  const { pathname } = useLocation();

  return (
    <footer className="relative mt-10">
      <div className="mx-auto max-w-6xl px-4 md:px-6 pb-8">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-2xl shadow-[0_20px_80px_rgba(0,0,0,0.35)] overflow-hidden">
          {/* Top */}
          <div className="p-6 md:p-8 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            {/* Brand + desc */}
            <div className="min-w-0 lg:max-w-md">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl">
                  <span className="material-symbols-outlined text-sky-300 text-[20px]">
                    navigation
                  </span>
                </div>
                <div className="leading-tight">
                  <div className="text-sm font-semibold">{brand}</div>
                  <div className="text-xs text-slate-300/60">
                    Hybrid PWA • Offline-first
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm text-slate-300/70 leading-relaxed">
                Deterministic routing + versioned graphs + resilient UX. Works under
                weak network and unstable signals.
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-300 tracking-wide">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                SYSTEM OPERATIONAL
              </div>
            </div>

            {/* Links */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-1 lg:w-[180px]">
              <FooterLink to="/" label="Home" active={pathname === "/"} />
              <FooterLink to="/map" label="Map" active={pathname === "/map"} />
              <FooterLink
                to="/features"
                label="Features"
                active={pathname === "/features"}
              />
              <FooterLink
                to="/about"
                label="About"
                active={pathname === "/about"}
              />
              <FooterLink
                to="/contact"
                label="Contact"
                active={pathname === "/contact"}
              />
            </div>

            {/* Indoor/Outdoor points */}
            <div className="w-full lg:w-[360px]">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm font-semibold">Coverage</div>
                    <div className="mt-1 text-xs text-slate-300/60">
                      Quick view of mapped points
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-slate-300/70">
                    <span className="h-2 w-2 rounded-full bg-sky-400" />
                    Live
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <PointStat
                    icon="near_me"
                    label="Outdoor Points"
                    value={outdoorPoints}
                  />
                  <PointStat
                    icon="domain"
                    label="Indoor Points"
                    value={indoorPoints}
                    accent
                  />
                </div>

                <div className="mt-4 flex gap-2">
                  <Link
                    to="/map"
                    className="flex-1 rounded-2xl border border-sky-500/25 bg-sky-500/15 px-4 py-2.5 text-center text-sm font-semibold transition hover:bg-sky-500/20"
                  >
                    Open Map
                  </Link>
                  <button
                    type="button"
                    className="flex-1 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-center text-sm font-semibold transition hover:bg-white/[0.05]"
                    onClick={() => alert("Indoor navigation: in development...")}
                  >
                    Indoor
                  </button>
                </div>
              </div>

              <div className="mt-3 text-xs text-slate-300/60">{note}</div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-white/10 bg-black/20 px-6 py-4 md:px-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs text-slate-300/60">
              © {new Date().getFullYear()} SandipNav System
            </div>
            <div className="text-xs text-slate-300/60">
              Built with reliability defaults: versioning, caching, and debounced rerouting.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ----------------- internals ----------------- */

function FooterLink({ to, label, active }) {
  return (
    <Link
      to={to}
      className={[
        "rounded-2xl border px-4 py-2.5 text-sm font-semibold transition backdrop-blur-xl text-center lg:text-left",
        active
          ? "border-sky-500/25 bg-sky-500/15 text-sky-100"
          : "border-white/10 bg-white/[0.03] text-slate-200/90 hover:bg-white/[0.05]",
      ].join(" ")}
    >
      {label}
    </Link>
  );
}

function PointStat({ icon, label, value, accent }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3 backdrop-blur-xl">
      <div className="flex items-start gap-2">
        <span
          className={[
            "material-symbols-outlined text-[18px] mt-[2px]",
            accent ? "text-emerald-300" : "text-sky-300",
          ].join(" ")}
        >
          {icon}
        </span>
        <div className="min-w-0">
          <div className="text-[10px] uppercase tracking-wide text-slate-300/60">
            {label}
          </div>
          <div
            className={[
              "mt-0.5 text-sm font-semibold",
              accent ? "text-emerald-300" : "text-slate-100",
            ].join(" ")}
          >
            {value}
          </div>
        </div>
      </div>
    </div>
  );
}