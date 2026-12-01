/**
 * Finds an indoor path between two node locations.
 * Returns an array of node IDs representing the path.
 * Stub implementation — replace with real A* / BFS once floor graph data is available.
 */
export function findIndoorPath(origin, destination) {
  if (
    origin.building === destination.building &&
    origin.floor === destination.floor &&
    origin.nodeId === destination.nodeId
  ) {
    return [origin.nodeId];
  }
  return [origin.nodeId, destination.nodeId];
}

export function DijkstraPathPlanner(origin, destination, graph) {
  // ===== GUARDRAILS =====
  if (!origin || !destination || !graph) {
    throw new Error("Invalid input to findIndoorPath");
  }

  const { nodes, edges } = graph;

  if (!nodes[origin.nodeId] || !nodes[destination.nodeId]) {
    throw new Error("Origin or destination node not found in graph");
  }

  // same node fast path
  if (origin.nodeId === destination.nodeId) {
    return [origin.nodeId];
  }

  // ===== INITIALIZATION =====
  const distances = new Map();
  const previous = new Map();
  const visited = new Set();

  // simple priority queue (can optimize later)
  const queue = new Set(Object.keys(nodes));

  for (const nodeId of queue) {
    distances.set(nodeId, Infinity);
    previous.set(nodeId, null);
  }

  distances.set(origin.nodeId, 0);

  // ===== DIJKSTRA =====
  while (queue.size > 0) {
    // get node with smallest distance
    let current = null;
    let minDistance = Infinity;

    for (const nodeId of queue) {
      const dist = distances.get(nodeId);
      if (dist < minDistance) {
        minDistance = dist;
        current = nodeId;
      }
    }

    // unreachable nodes
    if (current === null) break;

    queue.delete(current);
    visited.add(current);

    // early exit
    if (current === destination.nodeId) break;

    const neighbors = edges[current] || [];

    for (const { to, weight } of neighbors) {
      if (visited.has(to)) continue;

      const newDist = distances.get(current) + weight;

      if (newDist < distances.get(to)) {
        distances.set(to, newDist);
        previous.set(to, current);
      }
    }
  }

  // ===== PATH RECONSTRUCTION =====
  const path = [];
  let current = destination.nodeId;

  while (current) {
    path.unshift(current);
    current = previous.get(current);
  }

  // ===== FAILURE HANDLING =====
  if (path[0] !== origin.nodeId) {
    throw new Error("No path found between origin and destination");
  }

  return path;
}