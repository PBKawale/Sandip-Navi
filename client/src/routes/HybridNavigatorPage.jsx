import React from "react";
import { useOrchestrator, OState } from "../hooks/useOrchestrator.js";
import { getBuildingById } from "../data/buildingRegistry.js";
import HybridLocationPicker from "../components/Hybrid/HybridLocationPicker.jsx";
import JourneySummary      from "../components/Hybrid/JourneySummary.jsx";
import ConfirmationCard    from "../components/Hybrid/ConfirmationCard.jsx";
import IndoorNavView       from "../components/Indoor/IndoorNavView.jsx";
import OutdoorView         from "../components/Hybrid/OutdoorView.jsx";

export default function HybridNavigatorPage() {
  const {
    oState, legs, legIndex, totalLegs, currentLeg,
    origin, destination,
    planRoute, beginNavigation, completeLeg, reset,
  } = useOrchestrator();

  return (
    <div style={pageSt}>
      {/* ── Header ─────────────────────────────────────────────── */}
      <header style={headerSt}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {oState !== OState.IDLE && (
            <button onClick={reset} style={backBtnSt}>←</button>
          )}
          <span style={{ fontSize: 16, fontWeight: 600, color: "#F1F5F9" }}>
            Campus Navigation
          </span>
        </div>

        {oState === OState.LEG_ACTIVE && (
          <span style={{ fontSize: 12, color: "#64748B" }}>
            Step {legIndex + 1} / {totalLegs}
          </span>
        )}
      </header>

      {/* ── Content ────────────────────────────────────────────── */}
      <main style={mainSt}>

        {/* IDLE — location picker */}
        {oState === OState.IDLE && (
          <section style={panelSt}>
            <div style={{ fontSize: 13, color: "#64748B", marginBottom: 16 }}>
              Select your start and destination to plan a hybrid indoor–outdoor route.
            </div>
            <HybridLocationPicker onStart={planRoute} />
          </section>
        )}

        {/* SHOWING_SUMMARY — journey overview */}
        {oState === OState.SHOWING_SUMMARY && (
          <section style={panelSt}>
            <JourneySummary
              legs={legs}
              origin={origin}
              destination={destination}
              onBegin={beginNavigation}
              onBack={reset}
            />
          </section>
        )}

        {/* LEG_ACTIVE — render current leg */}
        {oState === OState.LEG_ACTIVE && currentLeg && (
          <ActiveLeg leg={currentLeg} onComplete={completeLeg} />
        )}

        {/* ARRIVED */}
        {oState === OState.ARRIVED && (
          <section style={{ ...panelSt, textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
            <div style={{ fontSize: 20, fontWeight: 600, color: "#F1F5F9", marginBottom: 8 }}>
              You've arrived!
            </div>
            <div style={{ fontSize: 14, color: "#94A3B8", marginBottom: 28 }}>
              {destination && (() => {
                const b = getBuildingById(destination.buildingId);
                const room = b?.getRooms(destination.floor).find((r) => r.nodeId === destination.nodeId)?.label ?? destination.nodeId;
                return `${b?.label} — ${room}`;
              })()}
            </div>
            <button onClick={reset} style={primaryBtnSt}>Plan Another Journey</button>
          </section>
        )}
      </main>
    </div>
  );
}

// ── Active leg renderer ────────────────────────────────────────

function ActiveLeg({ leg, onComplete }) {
  switch (leg.type) {
    case "INDOOR_NAVIGATE":
      return (
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <IndoorNavView leg={leg} onComplete={onComplete} />
        </div>
      );

    case "OUTDOOR_WALK":
      return (
        <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
          <OutdoorView
            path={null}
            onReachedDestination={onComplete}
          />
          <div style={outdoorLabelSt}>
            <span style={{ fontSize: 16 }}>🌤️</span>
            <span>{leg.label}</span>
          </div>
        </div>
      );

    case "FLOOR_TRANSITION":
    case "BUILDING_EXIT":
    case "BUILDING_ENTRY":
      return (
        <section style={panelSt}>
          <ConfirmationCard
            icon={leg.icon}
            message={leg.label}
            subtext={leg.subtext}
            confirmLabel={leg.confirmLabel}
            onConfirm={onComplete}
          />
        </section>
      );

    default:
      return null;
  }
}

// ── Styles ─────────────────────────────────────────────────────

const pageSt = {
  display: "flex", flexDirection: "column",
  height: "100vh", width: "100%",
  background: "#050A12", color: "#F1F5F9",
  overflow: "hidden",
};

const headerSt = {
  display: "flex", alignItems: "center", justifyContent: "space-between",
  padding: "14px 16px",
  background: "#0A0F1A",
  borderBottom: "0.5px solid rgba(255,255,255,0.08)",
  flexShrink: 0,
};

const mainSt = {
  flex: 1, overflow: "auto",
  display: "flex", flexDirection: "column",
};

const panelSt = {
  maxWidth: 520, width: "100%",
  margin: "0 auto", padding: "20px 16px",
};

const backBtnSt = {
  background: "transparent", border: "none",
  color: "#94A3B8", fontSize: 18, cursor: "pointer",
  padding: "2px 6px",
};

const primaryBtnSt = {
  padding: "12px 32px",
  borderRadius: 8, border: "none",
  background: "#534AB7", color: "#fff",
  fontSize: 15, fontWeight: 500, cursor: "pointer",
};

const outdoorLabelSt = {
  position: "absolute", top: 16, left: "50%",
  transform: "translateX(-50%)",
  background: "rgba(10,15,26,0.9)",
  border: "0.5px solid rgba(255,255,255,0.12)",
  borderRadius: 8, padding: "8px 16px",
  display: "flex", alignItems: "center", gap: 8,
  fontSize: 14, color: "#E2E8F0",
  zIndex: 800, whiteSpace: "nowrap",
};
