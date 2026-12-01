import React, { useState, useEffect } from "react";
import { BUILDINGS } from "../../data/buildingRegistry.js";

const defaultLoc = { buildingId: "ADMIN", floor: 1, nodeId: "" };

function LocationPanel({ label, variant, value, onChange }) {
  const building = BUILDINGS.find((b) => b.id === value.buildingId) ?? BUILDINGS[0];
  const floors    = Array.from({ length: building.totalFloors }, (_, i) => i + 1);
  const rooms     = building.getRooms(value.floor);

  const accent = variant === "from"
    ? { badge: { background: "#E1F5EE", color: "#0F6E56" } }
    : { badge: { background: "#EEEDFE", color: "#3C3489" } };

  return (
    <div style={{
      background: "#0F172A",
      border: "0.5px solid rgba(255,255,255,0.1)",
      borderRadius: 12,
      padding: "16px 18px",
    }}>
      <span style={{
        display: "inline-block",
        fontSize: 12, fontWeight: 500,
        padding: "3px 10px", borderRadius: 6,
        marginBottom: 14,
        ...accent.badge,
      }}>
        {label}
      </span>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 80px 1fr", gap: 10 }}>
        {/* Building */}
        <div>
          <label style={labelSt}>Building</label>
          <select
            value={value.buildingId}
            onChange={(e) => onChange({ buildingId: e.target.value, floor: 1, nodeId: "" })}
            style={selectSt}
          >
            {BUILDINGS.map((b) => (
              <option key={b.id} value={b.id}>{b.label}</option>
            ))}
          </select>
        </div>

        {/* Floor */}
        <div>
          <label style={labelSt}>Floor</label>
          <select
            value={value.floor}
            onChange={(e) => onChange({ ...value, floor: Number(e.target.value), nodeId: "" })}
            style={selectSt}
          >
            {floors.map((f) => (
              <option key={f} value={f}>F{f}</option>
            ))}
          </select>
        </div>

        {/* Room */}
        <div>
          <label style={labelSt}>Room / Area</label>
          <select
            value={value.nodeId}
            onChange={(e) => onChange({ ...value, nodeId: e.target.value })}
            style={selectSt}
          >
            <option value="">Select…</option>
            {rooms.map((r) => (
              <option key={r.nodeId} value={r.nodeId}>{r.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

export default function HybridLocationPicker({ onStart }) {
  const [from, setFrom] = useState(defaultLoc);
  const [to,   setTo]   = useState(defaultLoc);
  const [error, setError] = useState("");

  useEffect(() => { setError(""); }, [from, to]);

  const ready      = from.nodeId && to.nodeId;
  const same       = from.buildingId === to.buildingId
                  && from.floor === to.floor
                  && from.nodeId === to.nodeId;

  const handleStart = () => {
    if (!ready)  { setError("Please select a room for both locations."); return; }
    if (same)    { setError("Origin and destination are the same."); return; }
    onStart(from, to);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <LocationPanel label="From" variant="from" value={from} onChange={setFrom} />

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }} />
        <span style={{ fontSize: 13, color: "#64748B" }}>to</span>
        <span style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }} />
      </div>

      <LocationPanel label="To" variant="to" value={to} onChange={setTo} />

      {error && (
        <p style={{ margin: 0, fontSize: 13, color: "#F87171" }}>{error}</p>
      )}

      <button
        onClick={handleStart}
        disabled={!ready}
        style={{
          padding: "12px",
          borderRadius: 8,
          border: "none",
          background: ready ? "#534AB7" : "#1E293B",
          color: ready ? "#fff" : "#475569",
          fontSize: 15, fontWeight: 500,
          cursor: ready ? "pointer" : "not-allowed",
        }}
      >
        Plan Journey →
      </button>
    </div>
  );
}

const labelSt = { display: "block", fontSize: 11, color: "#64748B", marginBottom: 4 };
const selectSt = {
  width: "100%", padding: "7px 8px",
  borderRadius: 6,
  border: "0.5px solid rgba(255,255,255,0.12)",
  background: "#1E293B", color: "#F1F5F9",
  fontSize: 13, cursor: "pointer",
};
