// src/routes/MapPage.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import MapContainer from "../components/Map/MapContainer";

// new imports
import { useHybridRoute } from "../hooks/useHybridRoute";
import LocationPicker from "../components/Hybrid/LocationPicker";
import SegmentRenderer from "../components/Hybrid/SegmentRenderer";

const MapPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    currentSegment,
    isNavigating,
    startRoute,
    advance,
    reset,
  } = useHybridRoute();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
      return;
    }

    navigate("/", { replace: true });
  };

  return (
    <div
      style={{
        minHeight: "100dvh",
        height: "100dvh",
        boxSizing: "border-box",
        position: "relative", // important for overlays
      }}
    >
      <button
        type="button"
        onClick={handleBack}
        aria-label="Go back"
        style={{
          position: "absolute",
          top: 16,
          left: 16,
          zIndex: 800,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          width: 36,
          height: 36,
          borderRadius: 9999,
          border: "1px solid rgba(255,255,255,0.18)",
          background: "rgba(7,12,22,0.72)",
          color: "#fff",
          boxShadow: "0 10px 24px rgba(0,0,0,0.28)",
          backdropFilter: "blur(10px)",
          cursor: "pointer",
        }}
      >
        <span className="material-symbols-outlined text-[18px]">arrow_back</span>
      </button>

      {/* Always render map */}
      <MapContainer
        geojsonUrl="/data.geojson"
        defaultZoom={17}
        initialDestinationLabel={location.state?.prefillDestination || ""}
      />

     
    </div>
  );
};

export default MapPage;
