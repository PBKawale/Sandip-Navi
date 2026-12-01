// utils/colorMapper.js
// Tailored for the Sandip Institute GeoJSON structure.
// Properties use "Info", "Location", "location" (mixed case) — no "type" key.
// Geometry type is used as a fallback for unlabelled features.

export const COLOR_MAP = {
  parking:     { fill: "#F59E0B", stroke: "#D97706", label: "Parking" },
  ground:      { fill: "#22C55E", stroke: "#15803D", label: "Ground / Field" },
  building:    { fill: "#F97316", stroke: "#C2410C", label: "Building" },
  road:        { fill: "#94A3B8", stroke: "#475569", label: "Road / Path" },
  university:  { fill: "#818CF8", stroke: "#4F46E5", label: "University" },
  hostel:      { fill: "#C084FC", stroke: "#9333EA", label: "Hostel" },
  institute:   { fill: "#38BDF8", stroke: "#0284C7", label: "Institute" },
  college:     { fill: "#34D399", stroke: "#059669", label: "College" },
  point:       { fill: "#FB923C", stroke: "#EA580C", label: "Location Marker" },
  default:     { fill: "#6366F1", stroke: "#4338CA", label: "Other" },
};

/**
 * Derives a semantic key from a GeoJSON feature.
 * Handles mixed-case property names (Info / Location / location).
 */
const resolveKey = (feature) => {
  const props = feature?.properties || {};
  const geomType = feature?.geometry?.type;

  // Normalise all property values to lowercase for matching
  const info     = (props.Info     || "").toLowerCase().trim();
  const locUpper = (props.Location || "").toLowerCase().trim();
  const locLower = (props.location || "").toLowerCase().trim();
  const combined = info || locUpper || locLower;

  if (combined.includes("parking"))    return "parking";
  if (combined.includes("ground"))     return "ground";
  if (combined.includes("hostel"))     return "hostel";
  if (combined.includes("university")) return "university";
  if (combined.includes("institute"))  return "institute";
  if (combined.includes("collag") || combined.includes("college")) return "college";

  // Fallback: use geometry type
  if (geomType === "LineString" || geomType === "MultiLineString") return "road";
  if (geomType === "Point"      || geomType === "MultiPoint")      return "point";
  if (geomType === "Polygon"    || geomType === "MultiPolygon")    return "building";

  return "default";
};

/**
 * Returns { fill, stroke, label } for a given GeoJSON feature.
 */
export const getFeatureColors = (feature) => {
  const key = resolveKey(feature);
  return COLOR_MAP[key] ?? COLOR_MAP.default;
};

/**
 * Human-readable display name for a feature (for popups / tooltips).
 * Reads Info → Location → location → geometry type.
 */
export const getFeatureLabel = (feature) => {
  const props = feature?.properties || {};
  return (
    props.Info ||
    props.Location ||
    props.location ||
    feature?.geometry?.type ||
    "Feature"
  );
};

/**
 * Legend entries — filters out "default" so it doesn't clutter the UI.
 */
export const getLegendEntries = () =>
  Object.entries(COLOR_MAP)
    .filter(([key]) => key !== "default")
    .map(([key, val]) => ({ key, ...val }));
