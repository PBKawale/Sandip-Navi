import React, { useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Header from "./Header.jsx";
import { LANDING_SEARCH_ITEMS } from "../data/landingSearch.js";

function slugifyLabel(label) {
  return String(label || "")
    .trim()
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function LandingPage() {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const [indoorValue, setIndoorValue] = useState("");
  const [outdoorValue, setOutdoorValue] = useState("");

  const indoorOptions = useMemo(
    () => LANDING_SEARCH_ITEMS.filter((item) => item.type === "indoor"),
    []
  );

  const outdoorOptions = useMemo(
    () => [
      { id: "building-admin", label: "Admin Block", destinationLabel: "Admin Block" },
      { id: "building-boys-hostel", label: "Boys Hostel", destinationLabel: "Boys hostel" },
      { id: "building-girls-hostel", label: "Girls Hostel", destinationLabel: "Girls Hostel" },
      { id: "building-sirtc", label: "SIRTC", destinationLabel: "SIRTC" },
      {
        id: "building-siem",
        label: "Sandip Institute of Engineering and Management",
        destinationLabel: "Sandip institute of Engineering And Management",
      },
      { id: "building-polytechnic", label: "Sandip Polytechnic", destinationLabel: "Sandip Polytechnic" },
      { id: "building-su-s", label: "Sandip University S building", destinationLabel: "Sandip University S building" },
    ],
    []
  );

  const handleIndoorSelect = (value) => {
    setIndoorValue(value);
    if (!value) return;

    const item = indoorOptions.find((option) => option.id === value);
    if (!item) return;

    nav(item.buildingRoute);
  };

  const handleOutdoorSelect = (value) => {
    setOutdoorValue(value);
    if (!value) return;

    const item = outdoorOptions.find((option) => option.label === value);
    if (!item) return;

    nav(`/map/parking/${slugifyLabel(item.destinationLabel)}`, {
      state: { prefillDestination: item.destinationLabel },
    });
  };

  return (
    <div className="isolate min-h-screen overflow-x-hidden bg-[#070812] text-white antialiased selection:bg-cyan-400/25 selection:text-white">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#070812_0%,#080913_42%,#06070f_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,214,255,0.12),transparent_24%),radial-gradient(circle_at_82%_20%,rgba(173,70,255,0.12),transparent_18%),radial-gradient(circle_at_60%_80%,rgba(0,214,255,0.08),transparent_20%)]" />
        <div className="absolute inset-0 opacity-[0.045] bg-[radial-gradient(rgba(255,255,255,0.75)_0.8px,transparent_0.8px)] [background-size:26px_26px]" />
        <div className="absolute left-[-8rem] top-32 h-72 w-72 rounded-full border border-cyan-400/10" />
        <div className="absolute bottom-24 right-[-6rem] h-56 w-56 rounded-full border border-fuchsia-400/10" />
      </div>

      <Header />

      <main className="relative">
        <div className="mx-auto w-full max-w-7xl px-4 pb-36 pt-6 md:px-6 md:pb-14 md:pt-10">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(420px,0.98fr)] lg:gap-12">
            <section className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/15 bg-white/[0.03] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-300 shadow-[0_0_0_1px_rgba(34,211,238,0.04),0_14px_40px_rgba(0,0,0,0.25)] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.9)]" />
                Next-Gen Hybrid Systems
              </div>

              <h1 className="mt-7 text-[3rem] font-black leading-[0.95] tracking-[-0.05em] text-white sm:text-[4.25rem] lg:text-[5.15rem]">
                SITRC{" "}
                <span className="bg-[linear-gradient(135deg,#f38bff_0%,#8ea4ff_45%,#19dbff_100%)] bg-clip-text text-transparent">
                  Hybrid
                </span>
                <br />
                <span className="bg-[linear-gradient(135deg,#0fe4ff_0%,#5ec6ff_45%,#8ea4ff_100%)] bg-clip-text text-transparent">
                  Navigation
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300/78 sm:text-lg">
                Seamlessly transition between satellite precision and
                micro-location indoor mapping. Guided by light, powered by
                kinetic intelligence.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <ActionButton
                  title="Outdoor Navigation"
                  subtitle="Campus Map & Routes"
                  icon="north_east"
                  variant="primary"
                  onClick={() => nav("/map")}
                />
                <ActionButton
                  title="Indoor Navigation"
                  subtitle="Floor Plans & Rooms"
                  icon="domain"
                  variant="secondary"
                  onClick={() => nav("/indoor")}
                />
              </div>

              <div className="relative mt-8 overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(17,20,33,0.92),rgba(10,12,22,0.92))] p-4 shadow-[0_24px_70px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl">
                <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(0,214,255,0.05),transparent_35%,transparent_65%,rgba(160,99,255,0.05))]" />
                <div className="relative">
                  <div className="mb-3 flex items-center justify-between gap-3 px-1">
                    <div className="text-[10px] uppercase tracking-[0.24em] text-slate-400">
                      Campus Destinations
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                      Indoor · Outdoor
                    </div>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2">
                    <label className="flex flex-col gap-2 rounded-[22px] border border-white/10 bg-white/[0.04] px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition duration-200 focus-within:border-cyan-400/30 focus-within:bg-white/[0.06]">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-300/80">
                        Indoor
                      </span>
                      <div className="relative">
                        <select
                          value={indoorValue}
                          onChange={(e) => handleIndoorSelect(e.target.value)}
                          className="w-full appearance-none rounded-[18px] border border-white/10 bg-[linear-gradient(180deg,rgba(9,14,24,0.92),rgba(14,18,30,0.96))] px-4 py-3.5 pr-12 text-sm font-medium text-white outline-none shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition duration-200 placeholder:text-slate-500 focus:border-cyan-400/35 focus:bg-[linear-gradient(180deg,rgba(11,17,28,0.98),rgba(18,22,36,0.98))] focus:ring-2 focus:ring-cyan-400/10"
                          aria-label="Select indoor destination"
                        >
                          <option value="" className="bg-[#0d101b] text-slate-400">
                            Choose indoor location
                          </option>
                          {indoorOptions.map((item) => (
                            <option key={item.id} value={item.id} className="bg-[#0d101b] text-white">
                              {item.label}
                            </option>
                          ))}
                        </select>
                        <span className="pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-slate-400">
                          <span className="material-symbols-outlined text-[18px]">
                            expand_more
                          </span>
                        </span>
                      </div>
                    </label>

                    <label className="flex flex-col gap-2 rounded-[22px] border border-white/10 bg-white/[0.04] px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] transition duration-200 focus-within:border-cyan-400/30 focus-within:bg-white/[0.06]">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-fuchsia-300/80">
                        Outdoor
                      </span>
                      <div className="relative">
                        <select
                          value={outdoorValue}
                          onChange={(e) => handleOutdoorSelect(e.target.value)}
                          className="w-full appearance-none rounded-[18px] border border-white/10 bg-[linear-gradient(180deg,rgba(9,14,24,0.92),rgba(14,18,30,0.96))] px-4 py-3.5 pr-12 text-sm font-medium text-white outline-none shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition duration-200 placeholder:text-slate-500 focus:border-cyan-400/35 focus:bg-[linear-gradient(180deg,rgba(11,17,28,0.98),rgba(18,22,36,0.98))] focus:ring-2 focus:ring-cyan-400/10"
                          aria-label="Select outdoor destination"
                        >
                          <option value="" className="bg-[#0d101b] text-slate-400">
                            Choose outdoor building
                          </option>
                          {outdoorOptions.map((item) => (
                            <option key={item.id} value={item.label} className="bg-[#0d101b] text-white">
                              {item.label}
                            </option>
                          ))}
                        </select>
                        <span className="pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-slate-400">
                          <span className="material-symbols-outlined text-[18px]">
                            expand_more
                          </span>
                        </span>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              <div id="features" className="mt-7 grid grid-cols-3 gap-3 sm:max-w-xl">
                <Tile icon="cloud_off" title="OFFLINE" sub="MODE" />
                <Tile icon="route" title="GRAPH" sub="ROUTING" />
                <Tile icon="near_me" title="LIVE" sub="RE-ROUTE" />
              </div>
            </section>

            <aside className="relative">
              <div className="relative mx-auto max-w-[560px] rounded-[34px] border border-white/8 bg-[linear-gradient(180deg,rgba(18,20,33,0.96),rgba(11,13,22,0.98))] p-4 shadow-[0_30px_100px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl sm:p-5">
                <div className="absolute -right-6 top-10 hidden h-28 w-28 rounded-full border border-fuchsia-400/10 lg:block" />
                <div className="absolute -left-10 bottom-10 hidden h-32 w-32 rounded-full border border-cyan-400/10 lg:block" />

                <div
                  id="about"
                  className="overflow-hidden rounded-[28px] border border-white/8 bg-[linear-gradient(180deg,rgba(31,39,53,0.95),rgba(17,21,32,0.95))] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:p-6"
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Campus Interface
                    </div>
                    <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
                      Now
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-white/6 bg-[radial-gradient(circle_at_top,rgba(255,227,138,0.10),transparent_35%),linear-gradient(180deg,rgba(24,29,41,0.98),rgba(12,15,24,0.98))] px-4 py-6 shadow-[0_18px_50px_rgba(0,0,0,0.35)] sm:px-6 sm:py-7">
                    <div className="text-center">
                      <div className="text-[clamp(1.9rem,4vw,3rem)] font-black uppercase tracking-[-0.04em] text-[#d2c49b]">
                        Campus
                      </div>
                      <div className="-mt-2 text-[clamp(1rem,2.2vw,1.45rem)] font-bold uppercase tracking-[0.08em] text-[#cabd95]">
                        Campus Navigation
                      </div>
                    </div>

                    <div className="relative mx-auto mt-8 flex h-[188px] max-w-[290px] items-end justify-center">
                      <div className="absolute bottom-[34px] h-[68px] w-[68px] rounded-t-full border border-cyan-400/25 bg-[linear-gradient(180deg,rgba(67,212,255,0.35),rgba(25,65,98,0.45))] shadow-[0_0_35px_rgba(34,211,238,0.22)]" />
                      <TrajectoryArm
                        left="24px"
                        bottom="90px"
                        rotate="-38deg"
                        dotColor="bg-amber-500"
                        label="Boys Hostel"
                      />
                      <TrajectoryArm
                        left="118px"
                        bottom="116px"
                        rotate="0deg"
                        dotColor="bg-rose-500"
                        label="Core Building"
                      />
                      <TrajectoryArm
                        left="200px"
                        bottom="92px"
                        rotate="38deg"
                        dotColor="bg-violet-500"
                        label="Engineering"
                      />
                      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between px-2">
                        <MiniConsoleIcon icon="directions_walk" />
                        <div className="h-[2px] flex-1 bg-white/8" />
                        <MiniConsoleIcon icon="accessibility_new" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 rounded-[24px] border border-cyan-400/30 bg-[linear-gradient(90deg,rgba(6,17,27,0.96),rgba(13,16,27,0.96))] px-4 py-4 shadow-[0_18px_45px_rgba(0,0,0,0.35),inset_0_0_0_1px_rgba(34,211,238,0.08)]">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-cyan-400/80">
                          Current Trajectory
                        </div>
                        <div className="mt-1 text-sm font-semibold text-slate-100 sm:text-base">
                          Engineering Block A - Lab 402
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-3xl font-black leading-none tracking-[-0.05em] text-cyan-300">
                          2:45
                        </div>
                        <div className="mt-1 text-[9px] uppercase tracking-[0.18em] text-slate-500">
                          Estimated Time
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-3">
                    <MiniStat label="Buildings" value="6+" />
                    <MiniStat label="Rooms" value="45+" />
                    <MiniStat label="Status" value="Live" accent />
                  </div>

                  <div className="mt-4 flex gap-3">
                    <Link
                      to="/map"
                      className="flex-1 rounded-[18px] border border-cyan-400/20 bg-[linear-gradient(135deg,rgba(0,214,255,0.12),rgba(105,117,255,0.12))] px-4 py-3 text-center text-sm font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:border-cyan-400/30 hover:bg-[linear-gradient(135deg,rgba(0,214,255,0.16),rgba(105,117,255,0.16))]"
                    >
                      Open Map
                    </Link>
                    <button
                      type="button"
                      onClick={() => nav("/scan")}
                      className="flex-1 rounded-[18px] border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-slate-200 transition duration-200 hover:-translate-y-0.5 hover:bg-white/[0.07]"
                    >
                      Scan QR
                    </button>
                  </div>
                </div>

                <div className="mt-4 px-1 text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  © {new Date().getFullYear()} SandipNav System
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <MobileBottomNav nav={nav} pathname={pathname} />
    </div>
  );
}

function ActionButton({ title, subtitle, icon, variant, onClick }) {
  const activeStyles =
    variant === "primary"
      ? "border-fuchsia-300/15 bg-[linear-gradient(135deg,#ed77ff_0%,#d36ff9_40%,#b56fff_100%)] text-[#16091f] shadow-[0_18px_40px_rgba(213,92,255,0.3)]"
      : "border-white/10 bg-white/[0.045] text-white shadow-[0_18px_40px_rgba(0,0,0,0.28)]";

  const iconStyles =
    variant === "primary"
      ? "border-black/10 bg-black/10 text-[#16091f]"
      : "border-white/10 bg-white/[0.05] text-slate-200";

  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "group flex min-h-[74px] flex-1 items-center justify-between gap-4 rounded-[18px] border px-5 py-4 text-left transition duration-200 hover:-translate-y-0.5",
        activeStyles,
      ].join(" ")}
    >
      <div>
        <div className="text-base font-bold leading-none">{title}</div>
        <div
          className={[
            "mt-1 text-xs",
            variant === "primary" ? "text-[#341448]/75" : "text-slate-400",
          ].join(" ")}
        >
          {subtitle}
        </div>
      </div>
      <div
        className={[
          "grid h-10 w-10 shrink-0 place-items-center rounded-[14px] border transition duration-200 group-hover:scale-105",
          iconStyles,
        ].join(" ")}
      >
        <span className="material-symbols-outlined text-[20px]">{icon}</span>
      </div>
    </button>
  );
}

function Tile({ icon, title, sub }) {
  return (
    <div className="rounded-[20px] border border-white/8 bg-white/[0.035] px-3 py-4 shadow-[0_14px_34px_rgba(0,0,0,0.24)] backdrop-blur-md">
      <div className="mx-auto grid h-11 w-11 place-items-center rounded-[16px] border border-white/10 bg-[linear-gradient(135deg,rgba(12,220,255,0.12),rgba(146,88,255,0.12))] text-cyan-200">
        <span className="material-symbols-outlined text-[19px]">{icon}</span>
      </div>
      <div className="mt-3 text-center">
        <div className="text-[10px] font-bold tracking-[0.2em] text-slate-100">
          {title}
        </div>
        <div className="mt-1 text-[9px] tracking-[0.22em] text-slate-500">
          {sub}
        </div>
      </div>
    </div>
  );
}

function TrajectoryArm({ left, bottom, rotate, dotColor, label }) {
  return (
    <div
      className="absolute origin-bottom"
      style={{ left, bottom, transform: `rotate(${rotate})` }}
    >
      <div className="relative h-[74px] w-[3px] rounded-full bg-white/14">
        <div className="absolute inset-x-[-1px] bottom-0 top-0 rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.12),rgba(255,255,255,0.7))]" />
        <div
          className={[
            "absolute -left-[11px] top-[-12px] h-6 w-6 rounded-full border border-white/10 shadow-[0_0_0_6px_rgba(255,255,255,0.02)]",
            dotColor,
          ].join(" ")}
        />
      </div>
      <div className="absolute left-1/2 top-[-34px] -translate-x-1/2 whitespace-nowrap text-[8px] font-semibold uppercase tracking-[0.16em] text-slate-500">
        {label}
      </div>
    </div>
  );
}

function MiniConsoleIcon({ icon }) {
  return (
    <div className="grid h-14 w-14 place-items-center rounded-full border border-white/8 bg-white/[0.03] text-slate-500">
      <span className="material-symbols-outlined text-[22px]">{icon}</span>
    </div>
  );
}

function MiniStat({ label, value, accent }) {
  return (
    <div className="rounded-[18px] border border-white/8 bg-white/[0.035] p-4 shadow-[0_12px_28px_rgba(0,0,0,0.22)]">
      <div className="text-[9px] uppercase tracking-[0.18em] text-slate-500">
        {label}
      </div>
      <div
        className={[
          "mt-2 text-lg font-black tracking-[-0.04em]",
          accent
            ? "bg-[linear-gradient(135deg,#f08cff_0%,#73d8ff_100%)] bg-clip-text text-transparent"
            : "text-white",
        ].join(" ")}
      >
        {value}
      </div>
    </div>
  );
}

function MobileBottomNav({ nav, pathname }) {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 md:hidden">
      <div className="w-full px-4 pb-5">
        <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(15,18,29,0.96),rgba(10,12,21,0.96))] px-4 py-3 shadow-[0_20px_60px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <Tab
              icon="home"
              label="Home"
              active={pathname === "/"}
              onClick={() => nav("/")}
            />
            <Tab
              icon="map"
              label="Map"
              active={pathname === "/map"}
              onClick={() => nav("/map")}
            />
            <CenterAction onClick={() => nav("/scan")} />
            <Tab
              icon="history"
              label="Indoor"
              active={pathname === "/indoor"}
              onClick={() => nav("/indoor")}
            />
            <Tab
              icon="person"
              label="About"
              active={pathname === "/about"}
              onClick={() => nav("/about")}
            />
          </div>
        </div>
      </div>
    </nav>
  );
}

function Tab({ icon, label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex flex-col items-center gap-1 px-2"
    >
      <div
        className={[
          "grid h-10 w-10 place-items-center rounded-[15px] border transition duration-200",
          active
            ? "border-cyan-400/20 bg-[linear-gradient(135deg,rgba(0,214,255,0.16),rgba(134,91,255,0.16))] text-cyan-200"
            : "border-white/8 bg-white/[0.03] text-slate-400",
        ].join(" ")}
      >
        <span className="material-symbols-outlined text-[18px]">{icon}</span>
      </div>
      <div
        className={[
          "text-[10px] font-medium",
          active ? "text-cyan-200" : "text-slate-500",
        ].join(" ")}
      >
        {label}
      </div>
    </button>
  );
}

function CenterAction({ onClick }) {
  return (
    <button type="button" onClick={onClick} className="-mt-8" aria-label="Scan QR">
      <div className="relative">
        <div className="absolute inset-0 scale-110 rounded-full bg-fuchsia-500/25 blur-xl" />
        <div className="relative grid h-14 w-14 place-items-center rounded-full border border-fuchsia-300/20 bg-[linear-gradient(135deg,#ff7de7_0%,#cb79ff_55%,#7c92ff_100%)] shadow-[0_18px_44px_rgba(212,92,255,0.42)]">
          <span className="material-symbols-outlined text-[22px] text-[#16091f]">
            qr_code_scanner
          </span>
        </div>
      </div>
    </button>
  );
}
