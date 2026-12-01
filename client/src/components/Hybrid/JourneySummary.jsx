import React from "react";
import { getBuildingById } from "../../data/buildingRegistry.js";

export default function JourneySummary({ legs, origin, destination, onBegin, onBack }) {
  const oBuilding = getBuildingById(origin?.buildingId);
  const dBuilding = getBuildingById(destination?.buildingId);

  const fromLabel = oBuilding
    ? `${oBuilding.shortLabel} / F${origin.floor} / ${roomLabel(origin)}`
    : "—";
  const toLabel = dBuilding
    ? `${dBuilding.shortLabel} / F${destination.floor} / ${roomLabel(destination)}`
    : "—";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: "4px 0" }}>
      {/* Journey header */}
      <div style={{
        background: "#0F172A",
        border: "0.5px solid rgba(255,255,255,0.1)",
        borderRadius: 12,
        padding: "14px 16px",
      }}>
        <div style={{ fontSize: 11, color: "#64748B", marginBottom: 6 }}>YOUR JOURNEY</div>
        <div style={{ fontSize: 14, color: "#94A3B8", lineHeight: 1.5 }}>
          <span style={{ color: "#5DCAA5", fontWeight: 500 }}>{fromLabel}</span>
          <span style={{ margin: "0 8px", color: "#475569" }}>→</span>
          <span style={{ color: "#AFA9EC", fontWeight: 500 }}>{toLabel}</span>
        </div>
      </div>

      {/* Leg list */}
      <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
        {legs.map((leg, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
            {/* Timeline line */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{
                width: 32, height: 32, borderRadius: "50%",
                background: legColor(leg.type),
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 14, flexShrink: 0,
              }}>
                {leg.icon}
              </div>
              {i < legs.length - 1 && (
                <div style={{ width: 2, flex: 1, minHeight: 16, background: "rgba(255,255,255,0.06)", marginTop: 2 }} />
              )}
            </div>

            {/* Leg info */}
            <div style={{ paddingTop: 6, paddingBottom: i < legs.length - 1 ? 16 : 0 }}>
              <div style={{ fontSize: 14, color: "#E2E8F0", lineHeight: 1.4 }}>{leg.label}</div>
              {leg.subtext && (
                <div style={{ fontSize: 12, color: "#64748B", marginTop: 2 }}>{leg.subtext}</div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
        <button
          onClick={onBack}
          style={{
            flex: 1, padding: "11px",
            borderRadius: 8, border: "0.5px solid rgba(255,255,255,0.12)",
            background: "transparent", color: "#94A3B8",
            fontSize: 14, cursor: "pointer",
          }}
        >
          ← Back
        </button>
        <button
          onClick={onBegin}
          style={{
            flex: 2, padding: "11px",
            borderRadius: 8, border: "none",
            background: "#534AB7", color: "#fff",
            fontSize: 15, fontWeight: 500, cursor: "pointer",
          }}
        >
          Begin Navigation →
        </button>
      </div>
    </div>
  );
}

function legColor(type) {
  switch (type) {
    case "INDOOR_NAVIGATE":   return "rgba(93,202,165,0.2)";
    case "FLOOR_TRANSITION":  return "rgba(251,191,36,0.2)";
    case "BUILDING_EXIT":     return "rgba(248,113,113,0.2)";
    case "BUILDING_ENTRY":    return "rgba(167,139,250,0.2)";
    case "OUTDOOR_WALK":      return "rgba(56,189,248,0.2)";
    default:                  return "rgba(255,255,255,0.1)";
  }
}

function roomLabel(loc) {
  if (!loc) return "—";
  const building = getBuildingById(loc.buildingId);
  if (!building) return loc.nodeId;
  return building.getRooms(loc.floor).find((r) => r.nodeId === loc.nodeId)?.label ?? loc.nodeId;
}
