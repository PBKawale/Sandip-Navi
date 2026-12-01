import { useState, useCallback } from "react";
import { planJourney } from "../utils/journeyPlanner.js";

export const OState = {
  IDLE:            "IDLE",
  SHOWING_SUMMARY: "SHOWING_SUMMARY",
  LEG_ACTIVE:      "LEG_ACTIVE",
  ARRIVED:         "ARRIVED",
};

/**
 * Core orchestrator state machine.
 *
 * Flow:
 *   IDLE ──planRoute()──► SHOWING_SUMMARY ──beginNavigation()──► LEG_ACTIVE
 *   LEG_ACTIVE ──completeLeg()──► LEG_ACTIVE (next leg)  |  ARRIVED (last leg)
 *   ARRIVED | any state ──reset()──► IDLE
 */
export function useOrchestrator() {
  const [oState, setOState]       = useState(OState.IDLE);
  const [legs, setLegs]           = useState([]);
  const [legIndex, setLegIndex]   = useState(0);
  const [origin, setOrigin]       = useState(null);
  const [destination, setDest]    = useState(null);

  const planRoute = useCallback((orig, dest) => {
    const planned = planJourney(orig, dest);
    setLegs(planned);
    setLegIndex(0);
    setOrigin(orig);
    setDest(dest);
    setOState(OState.SHOWING_SUMMARY);
  }, []);

  const beginNavigation = useCallback(() => {
    setOState(OState.LEG_ACTIVE);
  }, []);

  const completeLeg = useCallback(() => {
    setLegIndex((i) => {
      const next = i + 1;
      if (next >= legs.length) {
        setOState(OState.ARRIVED);
        return i;
      }
      // stay in LEG_ACTIVE, just advance the index
      setOState(OState.LEG_ACTIVE);
      return next;
    });
  }, [legs.length]);

  const reset = useCallback(() => {
    setOState(OState.IDLE);
    setLegs([]);
    setLegIndex(0);
    setOrigin(null);
    setDest(null);
  }, []);

  return {
    oState,
    legs,
    legIndex,
    totalLegs: legs.length,
    currentLeg: legs[legIndex] ?? null,
    origin,
    destination,
    planRoute,
    beginNavigation,
    completeLeg,
    reset,
  };
}
