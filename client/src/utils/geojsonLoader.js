// utils/geojsonLoader.js

/**
 * Fetches and parses a GeoJSON file from a URL.
 * Throws a descriptive error on failure.
 */
export const loadGeoJson = async (url) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to load GeoJSON: ${response.status} ${response.statusText}`);
  }
  const data = await response.json();
  if (!data || data.type !== "FeatureCollection") {
    throw new Error("Invalid GeoJSON: expected a FeatureCollection");
  }
  return data;
};

/**
 * Computes a bounding box [minLng, minLat, maxLng, maxLat] from a FeatureCollection.
 * Returns null if no coordinate data is found.
 */
/**
 * Stub: returns a placeholder outdoor path between two node IDs.
 * Replace with real graph traversal once outdoor routing graph is available.
 */
export function findOutdoorPath(fromNodeId, toNodeId) {
  return { from: fromNodeId, to: toNodeId, coordinates: [] };
}

export const getBoundingBox = (geojson) => {
  const coords = [];

  const extractCoords = (geometry) => {
    if (!geometry) return;
    switch (geometry.type) {
      case "Point":
        coords.push(geometry.coordinates);
        break;
      case "LineString":
      case "MultiPoint":
        coords.push(...geometry.coordinates);
        break;
      case "Polygon":
      case "MultiLineString":
        geometry.coordinates.forEach((ring) => coords.push(...ring));
        break;
      case "MultiPolygon":
        geometry.coordinates.forEach((poly) =>
          poly.forEach((ring) => coords.push(...ring))
        );
        break;
      case "GeometryCollection":
        geometry.geometries.forEach(extractCoords);
        break;
      default:
        break;
    }
  };

  geojson.features.forEach((f) => extractCoords(f.geometry));

  if (coords.length === 0) return null;

  const lngs = coords.map((c) => c[0]);
  const lats = coords.map((c) => c[1]);

  return [
    Math.min(...lngs),
    Math.min(...lats),
    Math.max(...lngs),
    Math.max(...lats),
  ];
};
