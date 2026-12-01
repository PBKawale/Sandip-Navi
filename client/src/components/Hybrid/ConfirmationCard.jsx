import React from "react";

export default function ConfirmationCard({ icon, message, subtext, confirmLabel, onConfirm }) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: 32,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 1000,
        background: "#0F172A",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 16,
        padding: "28px 32px",
        minWidth: 300,
        maxWidth: 420,
        textAlign: "center",
        boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
      }}
    >
      <div style={{ fontSize: 40, marginBottom: 12 }}>{icon}</div>
      <div style={{ fontSize: 18, fontWeight: 600, color: "#F1F5F9", marginBottom: 6 }}>
        {message}
      </div>
      {subtext && (
        <div style={{ fontSize: 13, color: "#94A3B8", marginBottom: 20 }}>{subtext}</div>
      )}
      <button
        onClick={onConfirm}
        style={{
          padding: "11px 28px",
          background: "#534AB7",
          color: "#fff",
          border: "none",
          borderRadius: 8,
          fontSize: 15,
          fontWeight: 500,
          cursor: "pointer",
          width: "100%",
        }}
      >
        {confirmLabel}
      </button>
    </div>
  );
}
