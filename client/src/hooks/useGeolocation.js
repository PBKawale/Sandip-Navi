// hooks/useGeolocation.js
import { useState, useEffect, useCallback } from "react";

const DEFAULT_OPTIONS = {
  enableHighAccuracy: true,
  timeout: 10000,
  maximumAge: 0,
};

/**
 * Continuously tracks user's GPS position via watchPosition.
 * Returns { position, accuracy, error, supported, loading }
 */
const useGeolocation = (options = DEFAULT_OPTIONS) => {
  const [position, setPosition] = useState(null);   // { lat, lng }
  const [accuracy, setAccuracy] = useState(null);   // meters
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const supported = typeof navigator !== "undefined" && "geolocation" in navigator;

  const onSuccess = useCallback((pos) => {
    setPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    setAccuracy(pos.coords.accuracy);
    setError(null);
    setLoading(false);
  }, []);

  const onError = useCallback((err) => {
    const messages = {
      1: "Location permission denied. Please allow access in your browser settings.",
      2: "Location unavailable. Check your device GPS.",
      3: "Location request timed out.",
    };
    setError(messages[err.code] || "Unknown location error.");
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!supported) return;
    setLoading(true);
    const watchId = navigator.geolocation.watchPosition(onSuccess, onError, options);
    return () => navigator.geolocation.clearWatch(watchId);
  }, [supported, onSuccess, onError]);

  return { position, accuracy, error, loading, supported };
};

export default useGeolocation;
