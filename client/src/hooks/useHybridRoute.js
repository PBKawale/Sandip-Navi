import { useState, useCallback } from 'react';
import { planHybridRoute } from '../utils/hybridPlanner';

export function useHybridRoute() {
  const [segments, setSegments]     = useState([]);
  const [currentIndex, setIndex]    = useState(0);
  const [isNavigating, setNav]      = useState(false);

  const startRoute = useCallback((origin, destination) => {
    const planned = planHybridRoute(origin, destination);
    setSegments(planned);
    setIndex(0);
    setNav(true);
  }, []);

  const advance = useCallback(() => {
    setIndex(i => {
      if (i + 1 >= segments.length) { setNav(false); return i; }
      return i + 1;
    });
  }, [segments]);

  const reset = useCallback(() => {
    setSegments([]); setIndex(0); setNav(false);
  }, []);

  return {
    segments,
    currentSegment: segments[currentIndex] || null,
    currentIndex,
    totalSegments: segments.length,
    isNavigating,
    isLastSegment: currentIndex === segments.length - 1,
    startRoute,
    advance,
    reset,
  };
}