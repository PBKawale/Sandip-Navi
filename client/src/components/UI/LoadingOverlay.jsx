// components/UI/LoadingOverlay.jsx
import React from "react";

const LoadingOverlay = ({ message = "Loading map data…" }) => (
  <div style={{
    position: "absolute", inset: 0, zIndex: 1000,
    background: "rgba(10,12,18,0.82)",
    backdropFilter: "blur(6px)",
    display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center", gap: "16px",
    fontFamily: "'Space Mono', monospace",
  }}>
    <div style={{
      width: 48, height: 48,
      border: "3px solid rgba(255,255,255,0.1)",
      borderTop: "3px solid #38BDF8",
      borderRadius: "50%",
      animation: "spin 0.8s linear infinite",
    }} />
    <p style={{ color: "#94A3B8", fontSize: 13, letterSpacing: "0.08em", margin: 0 }}>
      {message}
    </p>
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

export default LoadingOverlay;
