import React from "react";

/**
 * Renders a pulsing blue dot at the user's GPS position,
 * plus an accuracy radius circle.
 * Uses Leaflet CircleMarker and Circle via react-leaflet.
 */
const UserLocationMarker = ({ L, map, position, accuracy }) => {
  const markerRef = React.useRef(null);
  const circleRef = React.useRef(null);
  const pulseIconRef = React.useRef(null);

  React.useEffect(() => {
    if (!L) return;

    // Keep a single icon instance and only move the Leaflet layers.
    pulseIconRef.current = L.divIcon({
      className: "",
      html: `
        <div style="position:relative;width:20px;height:20px;">
          <div style="
            position:absolute;inset:0;
            border-radius:50%;
            background:rgba(56,189,248,0.25);
            animation:gps-pulse 1.8s ease-out infinite;
          "></div>
          <div style="
            position:absolute;top:50%;left:50%;
            transform:translate(-50%,-50%);
            width:12px;height:12px;
            border-radius:50%;
            background:#38BDF8;
            border:2px solid white;
            box-shadow:0 0 10px #38BDF8;
          "></div>
        </div>
      `,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });
  }, [L]);

  React.useEffect(() => {
    if (!map || !L || !pulseIconRef.current) return;

    if (!position) {
      markerRef.current?.remove();
      markerRef.current = null;
      circleRef.current?.remove();
      circleRef.current = null;
      return;
    }

    const latLng = [position.lat, position.lng];

    if (!markerRef.current) {
      markerRef.current = L.marker(latLng, {
        icon: pulseIconRef.current,
        zIndexOffset: 1000,
      }).addTo(map);
    } else {
      markerRef.current.setLatLng(latLng);
    }

    if (accuracy) {
      if (!circleRef.current) {
        circleRef.current = L.circle(latLng, {
          radius: accuracy,
          color: "#38BDF8",
          fillColor: "#38BDF8",
          fillOpacity: 0.07,
          weight: 1,
          dashArray: "4 4",
        }).addTo(map);
      } else {
        circleRef.current.setLatLng(latLng);
        circleRef.current.setRadius(accuracy);
      }
    } else if (circleRef.current) {
      circleRef.current.remove();
      circleRef.current = null;
    }
  }, [L, map, position, accuracy]);

  React.useEffect(() => {
    return () => {
      markerRef.current?.remove();
      markerRef.current = null;
      circleRef.current?.remove();
      circleRef.current = null;
      pulseIconRef.current = null;
    };
  }, []);

  return null;
};

export default UserLocationMarker;
