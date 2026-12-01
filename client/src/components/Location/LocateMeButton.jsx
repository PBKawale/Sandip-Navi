// components/Location/LocateMeButton.jsx
import React from "react";

const LocateMeButton = ({ onClick, loading, supported, hasPosition }) => {
  const disabled = !supported || loading;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={
        !supported ? "Geolocation not supported" :
        loading ? "Fetching location…" :
        "Go to my location"
      }
      style={{
        position: "absolute", bottom: 84, right: 16, zIndex: 500,
        width: 48, height: 48, borderRadius: 12,
        background: hasPosition
          ? "linear-gradient(135deg, #0EA5E9, #38BDF8)"
          : "rgba(14,18,26,0.92)",
        border: hasPosition ? "none" : "1px solid rgba(255,255,255,0.12)",
        cursor: disabled ? "not-allowed" : "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        boxShadow: hasPosition
          ? "0 4px 20px rgba(56,189,248,0.45)"
          : "0 4px 16px rgba(0,0,0,0.4)",
        transition: "all 0.25s ease",
        opacity: disabled && !loading ? 0.4 : 1,
      }}
      onMouseEnter={(e) => {
        if (!disabled) e.currentTarget.style.transform = "scale(1.08)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      {loading ? (
        <div style={{
          width: 20, height: 20,
          border: "2px solid rgba(255,255,255,0.2)",
          borderTop: "2px solid #fff",
          borderRadius: "50%",
          animation: "spin 0.7s linear infinite",
        }} />
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="3" fill={hasPosition ? "white" : "#38BDF8"} />
          <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke={hasPosition ? "white" : "#38BDF8"} strokeWidth="2" strokeLinecap="round"/>
          <circle cx="12" cy="12" r="9" stroke={hasPosition ? "white" : "#38BDF8"} strokeWidth="1.5" opacity="0.5"/>
        </svg>
      )}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </button>
  );
};

export default LocateMeButton;
