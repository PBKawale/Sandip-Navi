// components/Popup/FeaturePopup.jsx
import React from "react";
import { getFeatureColors, getFeatureLabel } from "../../utils/colorMapper";

const FeaturePopup = ({ feature, onClose }) => {
  if (!feature) return null;
  const { fill } = getFeatureColors(feature);
  const props = feature.properties || {};
  const label = getFeatureLabel(feature);
  const geomType = feature.geometry?.type || "";

  // All property entries except empty ones
  const entries = Object.entries(props).filter(([, v]) => v !== null && v !== undefined && String(v).trim() !== "");

  // Human-readable geometry type
  const geomLabel = {
    Polygon: "Area / Polygon",
    MultiPolygon: "Area / Polygon",
    LineString: "Road / Path",
    MultiLineString: "Road / Path",
    Point: "Location Marker",
    MultiPoint: "Location Marker",
  }[geomType] || geomType;

  return (
    <div style={{
      position: "absolute", top: 16, right: 16, zIndex: 600,
      width: 260,
      background: "rgba(10,14,20,0.96)",
      backdropFilter: "blur(14px)",
      border: `1px solid ${fill}44`,
      borderLeft: `3px solid ${fill}`,
      borderRadius: 12,
      padding: "16px",
      fontFamily: "'Space Mono', monospace",
      boxShadow: `0 8px 40px rgba(0,0,0,0.55), 0 0 24px ${fill}1A`,
      animation: "slideIn 0.2s ease",
    }}>
      <style>{`
        @keyframes slideIn {
          from { opacity:0; transform:translateY(-10px); }
          to   { opacity:1; transform:translateY(0); }
        }
      `}</style>

      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            padding: "3px 9px",
            background: fill + "22", borderRadius: 5,
            marginBottom: 6,
          }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: fill }} />
            <span style={{ color: fill, fontSize: 9, letterSpacing: "0.14em", fontWeight: 700 }}>
              {geomLabel.toUpperCase()}
            </span>
          </div>
          <div style={{ color: "#E2E8F0", fontSize: 13, fontWeight: 700, lineHeight: 1.4 }}>
            {label}
          </div>
        </div>
        <button
          onClick={onClose}
          style={{
            background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 6, cursor: "pointer",
            color: "#94A3B8", fontSize: 12, padding: "4px 8px",
            lineHeight: 1, flexShrink: 0, marginLeft: 8,
          }}
        >✕</button>
      </div>

      {/* Properties table */}
      {entries.length > 0 ? (
        <div style={{
          background: "rgba(255,255,255,0.03)",
          borderRadius: 8, padding: "10px 12px",
          display: "flex", flexDirection: "column", gap: 8,
        }}>
          {entries.map(([k, v]) => (
            <div key={k} style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
              <span style={{ color: "#475569", fontSize: 10, letterSpacing: "0.08em", flexShrink: 0 }}>
                {k.toUpperCase()}
              </span>
              <span style={{
                color: "#CBD5E1", fontSize: 11,
                textAlign: "right", wordBreak: "break-word",
              }}>
                {String(v)}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div style={{
          color: "#334155", fontSize: 11, fontStyle: "italic",
          textAlign: "center", padding: "8px 0",
        }}>
          No additional properties
        </div>
      )}

      {/* Feature ID if present */}
      {feature.id !== undefined && (
        <div style={{
          marginTop: 10, paddingTop: 8,
          borderTop: "1px solid rgba(255,255,255,0.05)",
          color: "#334155", fontSize: 10, letterSpacing: "0.06em",
          display: "flex", justifyContent: "space-between",
        }}>
          <span>FEATURE ID</span>
          <span style={{ color: "#475569" }}>{feature.id}</span>
        </div>
      )}
    </div>
  );
};

export default FeaturePopup;
