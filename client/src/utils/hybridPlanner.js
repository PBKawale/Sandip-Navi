import { transitionRegistry } from '../data/transitionRegistry';
import { findIndoorPath } from './indoorPathfinder';
import { findOutdoorPath } from './geojsonLoader';

export function planHybridRoute(origin, destination) {
  // origin/destination = { building: "b1", floor: 3, nodeId: "b1_f3_room_5" }

  const segments = [];
  const isSameBuilding = origin.building === destination.building;
  const isSameFloor = origin.floor === destination.floor;

  // ── Same building, same floor ──────────────────────────────────
  if (isSameBuilding && isSameFloor) {
    segments.push({
      type: "indoor",
      building: origin.building,
      floor: origin.floor,
      path: findIndoorPath(origin, destination)
    });
    return segments;
  }

  // ── Same building, different floor ────────────────────────────
  if (isSameBuilding) {
    const stair = transitionRegistry.stairs[origin.building];

    segments.push({
      type: "indoor", building: origin.building, floor: origin.floor,
      path: findIndoorPath(origin, { building: origin.building, floor: origin.floor, nodeId: stair.nodeId(origin.floor) })
    });
    segments.push({
      type: "floor_transition",
      building: origin.building,
      fromFloor: origin.floor, toFloor: destination.floor,
      direction: destination.floor > origin.floor ? "up" : "down"
    });
    segments.push({
      type: "indoor", building: origin.building, floor: destination.floor,
      path: findIndoorPath(
        { building: origin.building, floor: destination.floor, nodeId: stair.nodeId(destination.floor) },
        destination
      )
    });
    return segments;
  }

  // ── Different buildings ────────────────────────────────────────
  const oStair = transitionRegistry.stairs[origin.building];
  const dStair = transitionRegistry.stairs[destination.building];
  const oExit  = transitionRegistry.exits[origin.building];
  const dExit  = transitionRegistry.exits[destination.building];

  // 1. Walk to stair on origin floor
  segments.push({
    type: "indoor", building: origin.building, floor: origin.floor,
    path: findIndoorPath(origin, { building: origin.building, floor: origin.floor, nodeId: oStair.nodeId(origin.floor) })
  });

  // 2. Go down to floor 1 (if not already there)
  if (origin.floor !== 1) {
    segments.push({ type: "floor_transition", building: origin.building, fromFloor: origin.floor, toFloor: 1, direction: "down" });
  }

  // 3. Walk from stair to exit on floor 1
  segments.push({
    type: "indoor", building: origin.building, floor: 1,
    path: findIndoorPath(
      { building: origin.building, floor: 1, nodeId: oStair.nodeId(1) },
      { building: origin.building, floor: 1, nodeId: oExit.indoorNodeId }
    )
  });

  // 4. ✅ Exit confirmation gate
  segments.push({ type: "exit_confirmation", building: origin.building });

  // 5. Outdoor route (your existing logic)
  segments.push({
    type: "outdoor",
    path: findOutdoorPath(oExit.outdoorNodeId, dExit.outdoorNodeId)
  });

  // 6. ✅ Entry confirmation gate
  segments.push({ type: "entry_confirmation", building: destination.building });

  // 7. Walk from entry to stair on floor 1
  segments.push({
    type: "indoor", building: destination.building, floor: 1,
    path: findIndoorPath(
      { building: destination.building, floor: 1, nodeId: dExit.indoorNodeId },
      { building: destination.building, floor: 1, nodeId: dStair.nodeId(1) }
    )
  });

  // 8. Go up to destination floor (if not floor 1)
  if (destination.floor !== 1) {
    segments.push({ type: "floor_transition", building: destination.building, fromFloor: 1, toFloor: destination.floor, direction: "up" });
  }

  // 9. Walk from stair to destination room
  segments.push({
    type: "indoor", building: destination.building, floor: destination.floor,
    path: findIndoorPath(
      { building: destination.building, floor: destination.floor, nodeId: dStair.nodeId(destination.floor) },
      destination
    )
  });

  return segments;
}