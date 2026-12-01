import { useState, useEffect } from "react";

// ─── static data ────────────────────────────────────────────────────────────
const BUILDINGS = [
  { id: "b1", label: "Building 1" },
  { id: "b2", label: "Building 2" },
  { id: "b3", label: "Building 3" },
  { id: "b4", label: "Building 4" },
  { id: "b5", label: "Building 5" },
];

const FLOORS = [1, 2, 3];

// Replace these with your actual room node IDs per building/floor
const ROOMS = {
  b1: {
    1: [
      { nodeId: "b1_f1_room_101", label: "Room 101" },
      { nodeId: "b1_f1_room_102", label: "Room 102" },
      { nodeId: "b1_f1_room_103", label: "Room 103" },
      { nodeId: "b1_f1_room_104", label: "Room 104" },
      { nodeId: "b1_f1_room_105", label: "Room 105" },
      { nodeId: "b1_f1_room_106", label: "Room 106" },
    ],
    2: [
      { nodeId: "b1_f2_room_201", label: "Room 201" },
      { nodeId: "b1_f2_room_202", label: "Room 202" },
      { nodeId: "b1_f2_room_203", label: "Room 203" },
      { nodeId: "b1_f2_room_204", label: "Room 204" },
      { nodeId: "b1_f2_room_205", label: "Room 205" },
      { nodeId: "b1_f2_room_206", label: "Room 206" },
    ],
    3: [
      { nodeId: "b1_f3_room_301", label: "Room 301" },
      { nodeId: "b1_f3_room_302", label: "Room 302" },
      { nodeId: "b1_f3_room_303", label: "Room 303" },
      { nodeId: "b1_f3_room_304", label: "Room 304" },
      { nodeId: "b1_f3_room_305", label: "Room 305" },
      { nodeId: "b1_f3_room_306", label: "Room 306" },
    ],
  },
  b2: {
    1: [
      { nodeId: "b2_f1_room_101", label: "Room 101" },
      { nodeId: "b2_f1_room_102", label: "Room 102" },
      { nodeId: "b2_f1_room_103", label: "Room 103" },
      { nodeId: "b2_f1_room_104", label: "Room 104" },
      { nodeId: "b2_f1_room_105", label: "Room 105" },
      { nodeId: "b2_f1_room_106", label: "Room 106" },
    ],
    2: [
      { nodeId: "b2_f2_room_201", label: "Room 201" },
      { nodeId: "b2_f2_room_202", label: "Room 202" },
      { nodeId: "b2_f2_room_203", label: "Room 203" },
      { nodeId: "b2_f2_room_204", label: "Room 204" },
      { nodeId: "b2_f2_room_205", label: "Room 205" },
      { nodeId: "b2_f2_room_206", label: "Room 206" },
    ],
    3: [
      { nodeId: "b2_f3_room_301", label: "Room 301" },
      { nodeId: "b2_f3_room_302", label: "Room 302" },
      { nodeId: "b2_f3_room_303", label: "Room 303" },
      { nodeId: "b2_f3_room_304", label: "Room 304" },
      { nodeId: "b2_f3_room_305", label: "Room 305" },
      { nodeId: "b2_f3_room_306", label: "Room 306" },
    ],
  },
  // Add b3, b4, b5 following the same pattern
};

// ─── helpers ─────────────────────────────────────────────────────────────────
const defaultLocation = { building: "b1", floor: 1, nodeId: "" };

function getRooms(building, floor) {
  return ROOMS[building]?.[floor] ?? [];
}

// ─── sub-component: single location panel ────────────────────────────────────
function LocationPanel({ label, variant, value, onChange }) {
  const rooms = getRooms(value.building, value.floor);

  // Reset nodeId when building or floor changes
  const handleBuilding = (building) => {
    onChange({ building, floor: 1, nodeId: "" });
  };

  const handleFloor = (floor) => {
    onChange({ ...value, floor: Number(floor), nodeId: "" });
  };

  const handleRoom = (nodeId) => {
    onChange({ ...value, nodeId });
  };

  const accentFrom = {
    badge:  { background: "#E1F5EE", color: "#0F6E56" },
    focus:  "#5DCAA5",
  };
  const accentTo = {
    badge:  { background: "#EEEDFE", color: "#3C3489" },
    focus:  "#AFA9EC",
  };
  const accent = variant === "from" ? accentFrom : accentTo;

  return (
    <div style={{
      background: "var(--color-background-primary)",
      border: "0.5px solid var(--color-border-tertiary)",
      borderRadius: "var(--border-radius-lg)",
      padding: "1rem 1.25rem",
    }}>
      {/* badge */}
      <span style={{
        display: "inline-block",
        fontSize: 12,
        fontWeight: 500,
        padding: "3px 10px",
        borderRadius: "var(--border-radius-md)",
        marginBottom: 12,
        ...accent.badge,
      }}>
        {label}
      </span>

      {/* selects row */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: 10,
      }}>
        {/* building */}
        <div>
          <label style={labelStyle}>Building</label>
          <select
            value={value.building}
            onChange={(e) => handleBuilding(e.target.value)}
            style={selectStyle}
          >
            {BUILDINGS.map((b) => (
              <option key={b.id} value={b.id}>{b.label}</option>
            ))}
          </select>
        </div>

        {/* floor */}
        <div>
          <label style={labelStyle}>Floor</label>
          <select
            value={value.floor}
            onChange={(e) => handleFloor(e.target.value)}
            style={selectStyle}
          >
            {FLOORS.map((f) => (
              <option key={f} value={f}>Floor {f}</option>
            ))}
          </select>
        </div>

        {/* room */}
        <div>
          <label style={labelStyle}>Room</label>
          <select
            value={value.nodeId}
            onChange={(e) => handleRoom(e.target.value)}
            style={selectStyle}
          >
            <option value="">Select room</option>
            {rooms.map((r) => (
              <option key={r.nodeId} value={r.nodeId}>{r.label}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}

// ─── main component ───────────────────────────────────────────────────────────
/**
 * LocationPicker
 *
 * Props:
 *   onStart(origin, destination) — called when user taps "Start Navigation"
 *     origin / destination = { building: "b1", floor: 3, nodeId: "b1_f3_room_301" }
 *
 *   initialOrigin      — optional pre-fill for origin
 *   initialDestination — optional pre-fill for destination
 */
export default function LocationPicker({
  onStart,
  initialOrigin = defaultLocation,
  initialDestination = defaultLocation,
}) {
  const [origin, setOrigin]           = useState(initialOrigin);
  const [destination, setDestination] = useState(initialDestination);
  const [error, setError]             = useState("");

  // clear error whenever selections change
  useEffect(() => { setError(""); }, [origin, destination]);

  const isReady = origin.nodeId && destination.nodeId;

  const isSameLocation =
    origin.building === destination.building &&
    origin.floor    === destination.floor    &&
    origin.nodeId   === destination.nodeId;

  const handleStart = () => {
    if (!isReady) {
      setError("Please select a room for both locations.");
      return;
    }
    if (isSameLocation) {
      setError("Origin and destination are the same room.");
      return;
    }
    onStart(origin, destination);
  };

  // summary text
  const summaryText = isReady
    ? `${labelFor(origin)} → ${labelFor(destination)}`
    : "Select a room in both locations to start.";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>

      <LocationPanel
        label="From"
        variant="from"
        value={origin}
        onChange={setOrigin}
      />

      {/* divider */}
      <div style={dividerStyle}>
        <span style={dividerLineStyle} />
        <span style={{ fontSize: 13, color: "var(--color-text-tertiary)", whiteSpace: "nowrap" }}>
          to
        </span>
        <span style={dividerLineStyle} />
      </div>

      <LocationPanel
        label="To"
        variant="to"
        value={destination}
        onChange={setDestination}
      />

      {/* route summary */}
      <div style={{
        background: "var(--color-background-secondary)",
        borderRadius: "var(--border-radius-md)",
        padding: "10px 14px",
        fontSize: 13,
        color: isReady ? "var(--color-text-primary)" : "var(--color-text-tertiary)",
        minHeight: 38,
        display: "flex",
        alignItems: "center",
      }}>
        {summaryText}
      </div>

      {/* error */}
      {error && (
        <p style={{ fontSize: 13, color: "var(--color-text-danger)", margin: 0 }}>
          {error}
        </p>
      )}

      {/* start button */}
      <button
        onClick={handleStart}
        disabled={!isReady}
        style={{
          width: "100%",
          padding: "11px",
          borderRadius: "var(--border-radius-md)",
          border: "none",
          background: isReady ? "#534AB7" : "var(--color-background-secondary)",
          color: isReady ? "#fff" : "var(--color-text-tertiary)",
          fontSize: 15,
          fontWeight: 500,
          cursor: isReady ? "pointer" : "not-allowed",
          transition: "opacity 0.15s",
        }}
      >
        Start Navigation
      </button>
    </div>
  );
}

// ─── style constants ──────────────────────────────────────────────────────────
const labelStyle = {
  display: "block",
  fontSize: 12,
  color: "var(--color-text-secondary)",
  marginBottom: 4,
};

const selectStyle = {
  width: "100%",
  padding: "7px 10px",
  borderRadius: "var(--border-radius-md)",
  border: "0.5px solid var(--color-border-secondary)",
  background: "var(--color-background-secondary)",
  color: "var(--color-text-primary)",
  fontSize: 14,
  cursor: "pointer",
};

const dividerStyle = {
  display: "flex",
  alignItems: "center",
  gap: 10,
};

const dividerLineStyle = {
  flex: 1,
  height: "0.5px",
  background: "var(--color-border-tertiary)",
  display: "block",
};

// ─── util ─────────────────────────────────────────────────────────────────────
function labelFor({ building, floor, nodeId }) {
  const b = BUILDINGS.find((x) => x.id === building)?.label ?? building;
  const room = getRooms(building, floor).find((r) => r.nodeId === nodeId)?.label ?? nodeId;
  return `${b} / Floor ${floor} / ${room}`;
}