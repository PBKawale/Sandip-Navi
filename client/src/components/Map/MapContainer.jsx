// components/Map/MapContainer.jsx
import React, { useEffect, useRef, useState, useCallback } from "react";
import GeoJsonLayer from "./GeoJsonLayer";
import FeatureLegend from "./FeatureLegend";
import UserLocationMarker from "../Location/UserLocationMarker";
import LocateMeButton from "../Location/LocateMeButton";
import FeaturePopup from "../Popup/FeaturePopup";
import LoadingOverlay from "../UI/LoadingOverlay";
import useGeoJson from "../../hooks/useGeoJson";
import useGeolocation from "../../hooks/useGeolocation";
import RouteNavigator from "../Map/RouteNavigator"

const MapContainer = ({
  geojsonUrl,
  defaultZoom = 16,
  initialDestinationLabel = "",
}) => {
  const mapRef = useRef(null);       // DOM node
  const mapInstanceRef = useRef(null); // Leaflet map instance
  const pathRendererRef = useRef(null);
  const [L, setL] = useState(null);
  const [mapReady, setMapReady] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState(null);

  const { data: geojson, bbox, loading: geoLoading, error: geoError } = useGeoJson(geojsonUrl);
  const { position, accuracy, error: geolocError, loading: geolocLoading, supported } = useGeolocation();

  // ---------- Bootstrap Leaflet (CDN already loaded) ----------
  useEffect(() => {
    if (typeof window !== "undefined" && window.L) {
      setL(window.L);
    }
  }, []);

  // ---------- Init Map ----------
  useEffect(() => {
    if (!L || !mapRef.current || mapInstanceRef.current) return;

    pathRendererRef.current = L.canvas({ padding: 0.5 });

    const map = L.map(mapRef.current, {
      center: [20.0108, 77.7760],
      zoom: defaultZoom,
      zoomControl: false,
      attributionControl: true,
      preferCanvas: true,
      renderer: pathRendererRef.current,
      zoomSnap: 0.25,
      zoomDelta: 0.25,
      wheelPxPerZoomLevel: 120,
    });

    // Tile layer — CartoDB Dark Matter for sleek outdoor look
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
      subdomains: "abcd",
      maxZoom: 20,
    }).addTo(map);

    // Custom zoom control — top right
    L.control.zoom({ position: "topright" }).addTo(map);

    mapInstanceRef.current = map;
    setMapReady(true);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      pathRendererRef.current = null;
      setMapReady(false);
    };
  }, [L, defaultZoom]);

  // ---------- Fit to GeoJSON bounds on load ----------
  useEffect(() => {
    if (!mapInstanceRef.current || !bbox) return;
    const [minLng, minLat, maxLng, maxLat] = bbox;
    mapInstanceRef.current.fitBounds(
      [[minLat, minLng], [maxLat, maxLng]],
      { padding: [40, 40], maxZoom: 18 }
    );
  }, [bbox]);

  // ---------- Go to my location ----------
  const handleLocateMe = useCallback(() => {
    if (!mapInstanceRef.current || !position) return;
    mapInstanceRef.current.flyTo([position.lat, position.lng], 17, {
      duration: 1.4,
      easeLinearity: 0.25,
    });
  }, [position]);

  const isLoading = geoLoading || (!mapReady && !geoError);
  const errorMsg = geoError || null;

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {/* Map DOM node */}
      <div ref={mapRef} style={{ width: "100%", height: "100%" }} />

      {/* Overlays */}
      {isLoading && <LoadingOverlay message={geoLoading ? "Loading GeoJSON…" : "Initializing map…"} />}

      {errorMsg && (
        <div style={{
          position: "absolute", top: 16, left: "50%", transform: "translateX(-50%)",
          zIndex: 700, background: "#7F1D1D", color: "#FCA5A5",
          padding: "10px 18px", borderRadius: 8, fontSize: 12,
          fontFamily: "monospace", border: "1px solid #B91C1C",
        }}>
          ⚠ {errorMsg}
        </div>
      )}

      {/* Geolocation error toast */}
      {geolocError && (
        <div style={{
          position: "absolute", bottom: 90, right: 16, zIndex: 700,
          background: "rgba(30,10,10,0.9)", color: "#FCA5A5",
          padding: "10px 14px", borderRadius: 8, fontSize: 11,
          fontFamily: "monospace", border: "1px solid #7F1D1D",
          maxWidth: 240,
        }}>
          📍 {geolocError}
        </div>
      )}

      {/* Map layers — rendered only when Leaflet map is ready */}
      {mapReady && L && (
  <>
    <GeoJsonLayer
      L={L}
      map={mapInstanceRef.current}
      data={geojson}
      onFeatureClick={setSelectedFeature}
    />

    <UserLocationMarker
      L={L}
      map={mapInstanceRef.current}
      position={position}
      accuracy={accuracy}
    />

    <RouteNavigator
      L={L}
      map={mapInstanceRef.current}
      data={geojson}
      initialDestinationLabel={initialDestinationLabel}
    />
  </>
)}

      {/* UI Controls */}
      <FeatureLegend />

      <LocateMeButton
        onClick={handleLocateMe}
        loading={geolocLoading}
        supported={supported}
        hasPosition={!!position}
      />

      {/* Feature info popup */}
      <FeaturePopup
        feature={selectedFeature}
        onClose={() => setSelectedFeature(null)}
      />
    </div>
  );
};

export default MapContainer;
