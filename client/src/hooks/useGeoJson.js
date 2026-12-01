// hooks/useGeoJson.js
import { useState, useEffect } from "react";
import { loadGeoJson, getBoundingBox } from "../utils/geojsonLoader";

/**
 * Fetches a GeoJSON file and returns its data + bounding box.
 * Re-fetches when `url` changes.
 */
const useGeoJson = (url) => {
  const [data, setData] = useState(null);
  const [bbox, setBbox] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;
    let cancelled = false;

    const fetch = async () => {
      setLoading(true);
      setError(null);
      try {
        const geojson = await loadGeoJson(url);
        if (!cancelled) {
          setData(geojson);
          setBbox(getBoundingBox(geojson));
        }
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetch();
    return () => { cancelled = true; };
  }, [url]);

  return { data, bbox, loading, error };
};

export default useGeoJson;
