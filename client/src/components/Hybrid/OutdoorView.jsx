import React from "react";
import MapContainer from "../Map/MapContainer";

export default function OutdoorView({ path, onReachedDestination }) {
  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <MapContainer geojsonUrl="/data.geojson" defaultZoom={17} />

      {onReachedDestination && (
        <button
          onClick={onReachedDestination}
          style={{
            position: "absolute",
            bottom: 24,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 1000,
            padding: "12px 32px",
            background: "#534AB7",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            fontSize: 15,
            fontWeight: 500,
            cursor: "pointer",
            boxShadow: "0 4px 16px rgba(83,74,183,0.4)",
          }}
        >
          I've reached the destination
        </button>
      )}
    </div>
  );
}
