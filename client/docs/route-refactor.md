# Indoor Routing Logic (Refactor Notes)

This document describes how indoor routes are calculated, specifically focusing on the logic found in `BuildingCRenderer.jsx` (and similar building renderers).

## 1. Merged Graph Construction
The system treats an entire building as a single graph, even if it spans multiple floors.

- **Nodes and Edges**: Each floor has its own layout JSON (e.g., `buildingCBasement.js`) containing nodes and edges.
- **Cross-Floor Edges**: Explicit edges (e.g., `CROSS_FLOOR_EDGES`) are defined to connect stairs or elevators between floors.
- **`buildMergedGraph(floors, crossEdges)`**: This function iterates through all floors, collects all nodes and edges, and adds the cross-floor connections into a single adjacency list (`adj`).

## 2. Pathfinding Algorithm
The routing uses **Dijkstra's Algorithm** to find the shortest path between a start and end node in the merged graph.

- **Weight Calculation**: Edge weights are determined by:
  1. `edge.weight` if explicitly defined.
  2. `polylineLength(pts)` (Euclidean distance of the edge geometry).
  3. Default to `1` if neither is available.
- **Global Path**: The `shortestPath` function returns a list of nodes and edge IDs that form the optimal route across the entire building.

## 3. Edge Geometry & Normalization (`normalizeEdgePoints`)
To ensure the path looks natural on a 2D floor plan, edges are "normalized" into specific shapes rather than just straight lines.

### Building C (Original Logic)
- **Room ↔ Passage**: If one node is a "passage" and the other is a "room", the path follows a specific L-shape:
  - Vertical movement from the room's center to the passage's Y-level.
  - Horizontal movement along the passage level to the passage's center.
- **Default L-shape**: For most other connections, a vertical-first L-shape is used (`[[ax, ay], [ax, by], [bx, by]]`).

### Building A (Stepped/Z-shape Logic)
- **Mid-point Step**: Instead of a sharp L-turn, it calculates a mid-point `mx` between the two nodes.
- **Path**: `[[ax, ay], [mx, ay], [mx, by], [bx, by]]`. This creates a "stepped" look that centers the vertical segment between the two points.

## 4. Normalization Refactor (Alignment)
To maintain consistency across buildings, `BuildingCRenderer.jsx` has been updated to use the stepped logic from `BuildingARenderer.jsx`. This removes the specialized "passage" detection in favor of the uniform mid-point step.

## 4. Multi-Floor Rendering
The global path is segmented for display:

- **`perFloorPath`**: The global path is filtered into per-floor sets of nodes and edges. This allows each floor's `EnhancedFloorPlan` to only render the segment of the path relevant to that floor.
- **Stair Bridges**: Visual `StairBridge` components are rendered between floor sections to show the transition (staircase) when the path moves from one floor to another.

## 5. Implementation Reference
Refer to `src/indoor/data/buildings/buildingC/BuildingCRenderer.jsx` for the current implementation of these patterns.
