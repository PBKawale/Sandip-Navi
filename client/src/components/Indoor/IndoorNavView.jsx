import React, { lazy, Suspense } from "react";
import { getBuildingById } from "../../data/buildingRegistry.js";

const EnhancedFloorPlan = lazy(() => import("../../indoor/enhanced_floor_plan.jsx"));

/**
 * Renders the indoor floor plan for a specific building/floor during active navigation.
 * Wraps EnhancedFloorPlan (untouched) with an instruction overlay and confirmation button.
 */
export default function IndoorNavView({ leg, onComplete }) {
  const { buildingId, floor, startNodeId, endNodeId, confirmLabel } = leg;
  const building = getBuildingById(buildingId);
  const layoutJson = building?.getLayoutJson(floor) ?? null;

  const destRoom = building?.getRooms(floor).find((r) => r.nodeId === endNodeId)?.label ?? endNodeId;
  const startRoom = building?.getRooms(floor).find((r) => r.nodeId === startNodeId)?.label ?? startNodeId;

  if (!layoutJson) {
    return (
      <div style={wrapSt}>
        <p style={{ color: "#F87171" }}>Floor plan not available for {buildingId}.</p>
        <ConfirmBtn label={confirmLabel} onClick={onComplete} />
      </div>
    );
  }

  return (
    <div style={wrapSt}>
      {/* Instruction bar */}
      <div style={instrBarSt}>
        <div style={{ fontSize: 11, color: "#64748B", marginBottom: 2 }}>
          {building?.label} — Floor {floor}
        </div>
        <div style={{ fontSize: 14, color: "#E2E8F0" }}>
          <span style={{ color: "#94A3B8" }}>From </span>
          <span style={{ color: "#5DCAA5", fontWeight: 500 }}>{startRoom}</span>
          <span style={{ color: "#94A3B8" }}> → </span>
          <span style={{ color: "#AFA9EC", fontWeight: 500 }}>{destRoom}</span>
        </div>
      </div>

      {/* Floor plan */}
      <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
        <Suspense fallback={
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "#64748B" }}>
            Loading floor plan…
          </div>
        }>
          <EnhancedFloorPlan layoutJson={layoutJson} />
        </Suspense>
      </div>

      {/* Confirm arrival */}
      <div style={footerSt}>
        <ConfirmBtn label={confirmLabel ?? "I've reached the destination"} onClick={onComplete} />
      </div>
    </div>
  );
}

function ConfirmBtn({ label, onClick }) {
  return (
    <button onClick={onClick} style={btnSt}>{label}</button>
  );
}

const wrapSt = {
  display: "flex", flexDirection: "column",
  width: "100%", height: "100%",
};

const instrBarSt = {
  background: "#0F172A",
  borderBottom: "0.5px solid rgba(255,255,255,0.08)",
  padding: "12px 16px",
  flexShrink: 0,
};

const footerSt = {
  background: "#0F172A",
  borderTop: "0.5px solid rgba(255,255,255,0.08)",
  padding: "12px 16px",
  flexShrink: 0,
};

const btnSt = {
  width: "100%", padding: "12px",
  borderRadius: 8, border: "none",
  background: "#534AB7", color: "#fff",
  fontSize: 15, fontWeight: 500, cursor: "pointer",
};
