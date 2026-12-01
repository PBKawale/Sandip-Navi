import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const { pathname } = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navItems = [
    { to: "/", label: "Home" },
    { to: "/map", label: "Outdoor" },
    { to: "/indoor", label: "Indoor" },
    { to: "/scan", label: "Scan" },
    { to: "/features", label: "Features" },
    { to: "/about", label: "About" },
    { to: "/contact", label: "Contact" },
  ];

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className="block">
      <div className="w-full px-4 pt-4 md:mx-auto md:max-w-[calc(72rem+102px)] md:px-6 md:pt-6">
        <div className="rounded-[30px] border border-white/20 bg-[linear-gradient(135deg,rgba(255,255,255,0.13),rgba(147,197,253,0.07)_55%,rgba(255,255,255,0.06))] shadow-[0_24px_70px_rgba(76,110,245,0.22),inset_0_1px_0_rgba(255,255,255,0.15)] backdrop-blur-xl">
          <div className="flex flex-row items-center justify-between px-5 py-4 md:px-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-2xl border border-sky-300/30 bg-[linear-gradient(135deg,rgba(56,189,248,0.30),rgba(99,102,241,0.20),rgba(255,255,255,0.10))] shadow-[0_12px_30px_rgba(56,189,248,0.22),inset_0_1px_0_rgba(255,255,255,0.20)] backdrop-blur-md">
                <span className="material-symbols-outlined text-sky-100 text-[20px]">
                  navigation
                </span>
              </div>
              <div className="leading-tight">
                <div className="text-sm font-bold tracking-[0.06em] text-white">SandipNav</div>
                <div className="text-[10px] uppercase tracking-[0.26em] text-sky-200/60">Hybrid PWA</div>
              </div>
            </div>

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-2 text-xs text-sky-50/85">
              {navItems.map((item) => (
                <HeaderLink
                  key={item.to}
                  to={item.to}
                  active={pathname === item.to}
                >
                  {item.label}
                </HeaderLink>
              ))}

              <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-[linear-gradient(135deg,rgba(56,189,248,0.14),rgba(255,255,255,0.08))] px-3 py-1.5 text-sky-100/85 shadow-[0_8px_20px_rgba(56,189,248,0.12)] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
                Live
              </span>
            </nav>

            {/* Mobile hamburger */}
            <button
              type="button"
              className={[
                "md:hidden grid h-11 w-11 place-items-center rounded-2xl border backdrop-blur-md transition duration-200",
                mobileMenuOpen
                  ? "border-sky-300/30 bg-[linear-gradient(135deg,rgba(56,189,248,0.24),rgba(99,102,241,0.14))] text-white shadow-[0_12px_30px_rgba(56,189,248,0.18)]"
                  : "border-white/20 bg-white/10 text-white/85 shadow-[0_10px_24px_rgba(76,110,245,0.12)] hover:bg-white/16 hover:border-white/25",
              ].join(" ")}
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-site-navigation"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              <span className="material-symbols-outlined text-[20px]">
                {mobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>

          {/* Mobile dropdown */}
          {mobileMenuOpen && (
            <div
              id="mobile-site-navigation"
              className="border-t border-white/10 px-4 pb-4 pt-3 md:hidden"
            >
              <div className="rounded-[28px] border border-white/15 bg-[linear-gradient(135deg,rgba(255,255,255,0.10),rgba(147,197,253,0.06))] p-3 shadow-[0_18px_50px_rgba(76,110,245,0.18)] backdrop-blur-md">
                <div className="grid grid-cols-2 gap-2">
                  {navItems.map((item) => (
                    <HeaderLink
                      key={item.to}
                      to={item.to}
                      active={pathname === item.to}
                      mobile
                    >
                      {item.label}
                    </HeaderLink>
                  ))}
                </div>

                <div className="mt-3 flex items-center justify-between rounded-2xl border border-emerald-400/20 bg-[linear-gradient(135deg,rgba(52,211,153,0.10),rgba(56,189,248,0.08))] px-3 py-2.5 text-xs text-sky-50/90 shadow-[0_8px_20px_rgba(52,211,153,0.08)] backdrop-blur-md">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
                    PWA ready
                  </span>
                  <span className="text-sky-100/60">Hybrid routing</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function HeaderLink({ to, active, children, mobile = false }) {
  return (
    <Link
      to={to}
      className={[
        mobile
          ? "rounded-2xl border px-4 py-3 text-sm font-medium text-center backdrop-blur-md transition duration-200"
          : "rounded-full border px-3.5 py-1.5 text-[12px] backdrop-blur-md transition duration-200",
        active
          ? "border-sky-300/35 bg-[linear-gradient(135deg,rgba(56,189,248,0.22),rgba(99,102,241,0.14),rgba(255,255,255,0.10))] text-white font-semibold shadow-[0_8px_24px_rgba(56,189,248,0.16)]"
          : "border-white/12 bg-white/6 text-sky-50/75 hover:bg-white/12 hover:border-white/20 hover:text-white shadow-[0_6px_16px_rgba(76,110,245,0.08)]",
      ].join(" ")}
    >
      {children}
    </Link>
  );
}
