import React, { lazy, Suspense } from "react";
import { adminBuildingData } from "../../indoor/data/admin_building.js";
import { libraryLayoutJson } from "../../indoor/data/library.js";

const EnhancedFloorPlan = lazy(() => import("../../indoor/enhanced_floor_plan.jsx"));

const BUILDING_DATA = {
  b1: adminBuildingData,
  b2: libraryLayoutJson,
};

export default function IndoorMapView({ building, floor, path, onReachedDestination }) {
  const layoutJson = BUILDING_DATA[building] || adminBuildingData;

  return (
    <div style={{ width: "100%", height: "100%", position: "relative" }}>
      <Suspense fallback={<div style={{ color: "#fff", padding: 24 }}>Loading floor plan…</div>}>
        <EnhancedFloorPlan layoutJson={layoutJson} />
      </Suspense>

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
