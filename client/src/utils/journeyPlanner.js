import { getBuildingById } from "../data/buildingRegistry.js";

/**
 * Decomposes an origin → destination pair into an ordered array of journey legs.
 *
 * Each leg: { type, label, icon, buildingId?, floor?, startNodeId?, endNodeId?,
 *             fromFloor?, toFloor?, direction?, fromBuildingId?, toBuildingId? }
 *
 * Leg types:
 *   INDOOR_NAVIGATE   — walk inside one floor (renders indoor floor plan)
 *   FLOOR_TRANSITION  — confirm stair traversal (renders ConfirmationCard)
 *   BUILDING_EXIT     — confirm exiting a building (renders ConfirmationCard)
 *   OUTDOOR_WALK      — walk outdoors between two buildings (renders outdoor map)
 *   BUILDING_ENTRY    — confirm entering a building (renders ConfirmationCard)
 */
export function planJourney(origin, destination) {
  const { buildingId: oBldg, floor: oFloor, nodeId: oNode } = origin;
  const { buildingId: dBldg, floor: dFloor, nodeId: dNode } = destination;

  const oBuilding = getBuildingById(oBldg);
  const dBuilding = getBuildingById(dBldg);
  const legs = [];

  if (oBldg === dBldg) {
    if (oFloor === dFloor) {
      // ── Same building, same floor ──────────────────────────────
      legs.push(indoorLeg(oBldg, oFloor, oNode, dNode));
    } else {
      // ── Same building, different floors ───────────────────────
      const stair = oBuilding.stairNodeId;

      legs.push(indoorLeg(oBldg, oFloor, oNode, stair,
        `Walk to stairwell on Floor ${oFloor}, ${oBuilding.shortLabel}`));
      legs.push(floorTransitionLeg(oBldg, oFloor, dFloor));
      legs.push(indoorLeg(oBldg, dFloor, stair, dNode,
        `Walk to ${roomLabel(dBldg, dFloor, dNode)}`));
    }
  } else {
    // ── Different buildings — full cross-campus journey ────────
    const oEntry = oBuilding.entryNodeId;
    const oStair = oBuilding.stairNodeId;
    const dEntry = dBuilding.entryNodeId;
    const dStair = dBuilding.stairNodeId;

    // 1. Get to ground floor of origin building
    if (oFloor !== 1) {
      legs.push(indoorLeg(oBldg, oFloor, oNode, oStair,
        `Walk to stairwell on Floor ${oFloor}, ${oBuilding.shortLabel}`));
      legs.push(floorTransitionLeg(oBldg, oFloor, 1));
      legs.push(indoorLeg(oBldg, 1, oStair, oEntry,
        `Walk to ${oBuilding.shortLabel} exit`));
    } else {
      legs.push(indoorLeg(oBldg, 1, oNode, oEntry,
        `Walk to ${oBuilding.shortLabel} exit`));
    }

    // 2. Exit → outdoor → entry
    legs.push({
      type: "BUILDING_EXIT",
      buildingId: oBldg,
      label: `Exit ${oBuilding.label}`,
      icon: "🚪",
      subtext: "Walk out through the main entrance, then confirm.",
      confirmLabel: "I've exited the building",
    });
    legs.push({
      type: "OUTDOOR_WALK",
      fromBuildingId: oBldg,
      toBuildingId: dBldg,
      label: `select current location to ${dBuilding.label}`,
      icon: "🌤️",
    });
    legs.push({
      type: "BUILDING_ENTRY",
      buildingId: dBldg,
      label: `Enter ${dBuilding.label}`,
      icon: "🏢",
      subtext: "Walk inside through the main entrance, then confirm.",
      confirmLabel: "I've entered the building",
    });

    // 3. Get to destination floor in destination building
    if (dFloor !== 1) {
      legs.push(indoorLeg(dBldg, 1, dEntry, dStair,
        `Walk to stairwell in ${dBuilding.shortLabel}`));
      legs.push(floorTransitionLeg(dBldg, 1, dFloor));
      legs.push(indoorLeg(dBldg, dFloor, dStair, dNode,
        `Walk to ${roomLabel(dBldg, dFloor, dNode)}`));
    } else {
      legs.push(indoorLeg(dBldg, 1, dEntry, dNode,
        `Walk to ${roomLabel(dBldg, dFloor, dNode)}`));
    }
  }

  return legs;
}

// ── Leg builders ──────────────────────────────────────────────

function indoorLeg(buildingId, floor, startNodeId, endNodeId, label) {
  const building = getBuildingById(buildingId);
  const destLabel = roomLabel(buildingId, floor, endNodeId);
  return {
    type: "INDOOR_NAVIGATE",
    buildingId,
    floor,
    startNodeId,
    endNodeId,
    label: label ?? `Navigate to ${destLabel}`,
    icon: "📍",
    confirmLabel: "I've reached the destination",
  };
}

function floorTransitionLeg(buildingId, fromFloor, toFloor) {
  const direction = toFloor > fromFloor ? "up" : "down";
  return {
    type: "FLOOR_TRANSITION",
    buildingId,
    fromFloor,
    toFloor,
    direction,
    label: `Take stairs ${direction} to Floor ${toFloor}`,
    icon: "🪜",
    subtext: `Currently on Floor ${fromFloor}`,
    confirmLabel: "I'm on the correct floor",
  };
}

function roomLabel(buildingId, floor, nodeId) {
  const building = getBuildingById(buildingId);
  if (!building) return nodeId;
  return building.getRooms(floor).find((r) => r.nodeId === nodeId)?.label ?? nodeId;
}
