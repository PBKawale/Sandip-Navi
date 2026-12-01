// components/Map/FeatureLegend.jsx
import React, { useState } from "react";

// Only the categories present in the SandipNav GeoJSON
const LEGEND_ITEMS = [
  { fill: "#F97316", label: "Building" },
  { fill: "#22C55E", label: "Ground / Field" },
  { fill: "#F59E0B", label: "Parking" },
  { fill: "#94A3B8", label: "Road / Path" },
  { fill: "#818CF8", label: "University" },
  { fill: "#C084FC", label: "Hostel" },
  { fill: "#38BDF8", label: "Institute" },
  { fill: "#34D399", label: "College" },
  { fill: "#38BDF8", label: "Your Location", isPulse: true },
];

const FeatureLegend = () => {
  // Changed initial state to true to make it collapsed by default
  const [collapsed, setCollapsed] = useState(true);

  return (
    <div style={{
      position: "absolute", bottom: 100, left: 16, zIndex: 500,
      background: "rgba(10,14,20,0.92)",
      backdropFilter: "blur(12px)",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 12,
      padding: collapsed ? "10px 14px" : "14px 16px",
      minWidth: 170,
      fontFamily: "'Space Mono', monospace",
      boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
      transition: "padding 0.2s ease",
    }}>
      {/* Header */}
      <div
        onClick={() => setCollapsed(!collapsed)}
        style={{
          display: "flex", alignItems: "center", justifyContent: "space-between",
          cursor: "pointer", gap: 12, userSelect: "none",
        }}
      >
        <span style={{ color: "#CBD5E1", fontSize: 11, fontWeight: 700, letterSpacing: "0.12em" }}>
          LEGEND
        </span>
        <span style={{
          color: "#475569", fontSize: 9,
          transform: collapsed ? "rotate(-90deg)" : "rotate(0deg)",
          transition: "transform 0.2s",
        }}>▼</span>
      </div>

      {/* Entries */}
      {!collapsed && (
        <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
          {LEGEND_ITEMS.map(({ fill, label, isPulse }) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: isPulse ? 10 : 12,
                height: isPulse ? 10 : 12,
                borderRadius: isPulse ? "50%" : 3,
                flexShrink: 0,
                background: fill,
                boxShadow: `0 0 ${isPulse ? "8px" : "5px"} ${fill}99`,
                animation: isPulse ? "gps-pulse 2s ease-out infinite" : "none",
              }} />
              <span style={{ color: "#94A3B8", fontSize: 11, letterSpacing: "0.03em" }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FeatureLegend;