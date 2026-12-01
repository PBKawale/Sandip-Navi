import React, { useState, useRef, useEffect, lazy, Suspense } from "react";

import { buildingAbasement } from "./indoor/data/buildingAbasement.js";
import { buildingAGround }   from "./indoor/data/buildingAGround.js";
import { buildingAFirst }    from "./indoor/data/buildingAFirst.js";

const EnhancedFloorPlan = lazy(() => import("./indoor/enhanced_floor_plan.jsx"));

const FLOORS = [
  { id: "basement", label: "Basement (AL)", layout: buildingAbasement },
  { id: "ground",   label: "Ground Floor",  layout: buildingAGround   },
  { id: "first",    label: "First Floor",   layout: buildingAFirst    },
];

export default function BuildingARenderer({
  startLocation = "stairs",
  endLocation = "passage",
}) {
  const [activeId, setActiveId] = useState(FLOORS[0].id);
  const sectionRefs = useRef({});

  useEffect(() => {
    const observers = FLOORS.map(({ id }) => {
      const el = sectionRefs.current[id];
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveId(id); },
        { threshold: 0.25 },
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o?.disconnect());
  }, []);

  const scrollTo = (id) => {
    setActiveId(id);
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", background: "#0c0c0c", color: "#fff", minHeight: "100vh" }}>

      {/* Sticky tab bar */}
      <div style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(12,12,12,0.95)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
        padding: "14px 20px 0",
      }}>
        <h2 style={{
          margin: "0 0 12px 0", fontSize: 20, fontWeight: 700,
          background: "linear-gradient(135deg, #4ea1ff, #64b5f6)",
          backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          Building A — All Floors
        </h2>
        <div style={{ display: "flex", gap: 4 }}>
          {FLOORS.map(({ id, label }) => {
            const active = id === activeId;
            return (
              <button key={id} onClick={() => scrollTo(id)} style={{
                padding: "7px 18px", border: "none",
                borderRadius: "8px 8px 0 0",
                background: active ? "rgba(78,161,255,0.15)" : "transparent",
                color: active ? "#4ea1ff" : "rgba(255,255,255,0.45)",
                fontSize: 13, fontWeight: active ? 700 : 400,
                cursor: "pointer", whiteSpace: "nowrap",
                borderBottom: active ? "2px solid #4ea1ff" : "2px solid transparent",
                transition: "all 150ms",
              }}>
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Floor sections */}
      {FLOORS.map(({ id, label, layout }, idx) => (
        <section
          key={id}
          ref={el => { sectionRefs.current[id] = el; }}
          style={{ borderBottom: idx < FLOORS.length - 1 ? "3px solid rgba(255,255,255,0.06)" : "none" }}
        >
          <div style={{
            display: "flex", alignItems: "center", gap: 12,
            padding: "12px 20px",
            background: "rgba(78,161,255,0.05)",
            borderTop: "1px solid rgba(78,161,255,0.12)",
          }}>
            <span style={{
              background: "rgba(78,161,255,0.18)", border: "1px solid rgba(78,161,255,0.4)",
              borderRadius: 8, padding: "4px 14px",
              fontSize: 13, fontWeight: 700, color: "#4ea1ff",
            }}>
              {label}
            </span>
          </div>

          <div style={{ minHeight: 0 }}>
            <Suspense fallback={<div style={{ padding: 40, color: "rgba(255,255,255,0.3)" }}>Loading {label}...</div>}>
              <EnhancedFloorPlan
                layoutJson={layout}
                startLocation={startLocation}
                endLocation={endLocation}
              />
            </Suspense>
          </div>
        </section>
      ))}
    </div>
  );
}