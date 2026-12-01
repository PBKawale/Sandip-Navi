import React, { useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const ROUTE_STYLE = {
  color: "#38BDF8",
  weight: 5,
  opacity: 0.95,
};

const CONNECTOR_STYLE = {
  color: "#F59E0B",
  weight: 3,
  opacity: 0.9,
  dashArray: "8,8",
};

const BRIDGE_STYLE = {
  color: "#A78BFA",
  weight: 4,
  opacity: 0.95,
  dashArray: "10,10",
};

const SNAP_MAX_METERS = 120;
const NODE_STITCH_TOLERANCE_METERS = 8;

function getLabel(feature) {
  if (!feature?.properties) return null;
  return feature.properties.Location || feature.properties.location || null;
}

function isNamedPoint(feature) {
  return feature?.geometry?.type === "Point" && !!getLabel(feature);
}

function isLineString(feature) {
  return feature?.geometry?.type === "LineString";
}

function coordKey([lng, lat]) {
  return `${lng.toFixed(6)},${lat.toFixed(6)}`;
}

function toLatLng([lng, lat]) {
  return [lat, lng];
}

function slugifyLabel(label) {
  return String(label || "")
    .trim()
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function optionKey(option) {
  const [lng, lat] = option.coord || [];
  return [
    slugifyLabel(option.label),
    Number.isFinite(lng) ? lng.toFixed(6) : "0",
    Number.isFinite(lat) ? lat.toFixed(6) : "0",
  ].join(":");
}

function metersBetween(a, b) {
  const [lng1, lat1] = a;
  const [lng2, lat2] = b;

  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;

  const s1 = (lat1 * Math.PI) / 180;
  const s2 = (lat2 * Math.PI) / 180;

  const x =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(s1) * Math.cos(s2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);

  return 2 * R * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

function projectPointOnSegment(p, a, b) {
  const ax = a[0];
  const ay = a[1];
  const bx = b[0];
  const by = b[1];
  const px = p[0];
  const py = p[1];

  const abx = bx - ax;
  const aby = by - ay;
  const apx = px - ax;
  const apy = py - ay;

  const abLen2 = abx * abx + aby * aby;
  if (abLen2 === 0) {
    return { point: a, t: 0 };
  }

  let t = (apx * abx + apy * aby) / abLen2;
  t = Math.max(0, Math.min(1, t));

  return {
    point: [ax + abx * t, ay + aby * t],
    t,
  };
}

function nearestGraphNode(coord, graphNodes) {
  let best = null;

  for (const node of graphNodes) {
    const dist = metersBetween(coord, node.coord);
    if (!best || dist < best.distance) {
      best = {
        nodeId: node.id,
        coord: node.coord,
        distance: dist,
      };
    }
  }

  return best;
}

function nearestPointOnGraph(coord, lines, graphNodes) {
  let bestProjection = null;

  for (const line of lines) {
    const coords = line.geometry.coordinates || [];
    for (let i = 0; i < coords.length - 1; i++) {
      const a = coords[i];
      const b = coords[i + 1];
      const projection = projectPointOnSegment(coord, a, b);
      const dist = metersBetween(coord, projection.point);

      if (!bestProjection || dist < bestProjection.distance) {
        bestProjection = {
          snappedCoord: projection.point,
          distance: dist,
        };
      }
    }
  }

  const nearestNode = nearestGraphNode(
    bestProjection?.snappedCoord || coord,
    graphNodes
  );

  if (!nearestNode) return null;

  return {
    snappedCoord: bestProjection?.snappedCoord || nearestNode.coord,
    nodeId: nearestNode.nodeId,
    nodeCoord: nearestNode.coord,
    distanceToLine: bestProjection?.distance ?? nearestNode.distance,
    distanceToNode: nearestNode.distance,
  };
}

function buildGraph(features) {
  const lineFeatures = (features || []).filter(isLineString);

  const nodeMap = new Map();
  const adjacency = new Map();

  function ensureNode(coord) {
    const key = coordKey(coord);

    if (!nodeMap.has(key)) {
      const node = {
        id: key,
        key,
        coord,
      };
      nodeMap.set(key, node);
      adjacency.set(key, []);
    }

    return nodeMap.get(key);
  }

  function addDirectedEdge(fromNode, toNode, weight) {
    const edges = adjacency.get(fromNode.id) || [];
    const exists = edges.some((e) => e.to === toNode.id);

    if (!exists) {
      edges.push({
        to: toNode.id,
        weight,
        coord: toNode.coord,
      });
    }
  }

  function addEdge(a, b) {
    const na = ensureNode(a);
    const nb = ensureNode(b);

    if (na.id === nb.id) return;

    const weight = metersBetween(na.coord, nb.coord);

    addDirectedEdge(na, nb, weight);
    addDirectedEdge(nb, na, weight);
  }

  for (const line of lineFeatures) {
    const coords = line.geometry.coordinates || [];
    for (let i = 0; i < coords.length - 1; i++) {
      addEdge(coords[i], coords[i + 1]);
    }
  }

  const graph = {
    lines: lineFeatures,
    nodes: Array.from(nodeMap.values()),
    adjacency,
  };

  stitchNearbyNodes(graph, NODE_STITCH_TOLERANCE_METERS);

  return graph;
}

function stitchNearbyNodes(graph, toleranceMeters) {
  const nodes = graph.nodes || [];

  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i];
      const b = nodes[j];
      const d = metersBetween(a.coord, b.coord);

      if (d > toleranceMeters) continue;
      if (a.id === b.id) continue;

      const aEdges = graph.adjacency.get(a.id) || [];
      const bEdges = graph.adjacency.get(b.id) || [];

      if (!aEdges.some((e) => e.to === b.id)) {
        aEdges.push({
          to: b.id,
          weight: d,
          coord: b.coord,
        });
      }

      if (!bEdges.some((e) => e.to === a.id)) {
        bEdges.push({
          to: a.id,
          weight: d,
          coord: a.coord,
        });
      }
    }
  }
}

function shortestPath(graph, startId, endId) {
  if (!graph?.adjacency?.has(startId) || !graph?.adjacency?.has(endId)) {
    return null;
  }

  const dist = new Map();
  const prev = new Map();
  const visited = new Set();

  for (const nodeId of graph.adjacency.keys()) {
    dist.set(nodeId, Infinity);
  }

  dist.set(startId, 0);

  while (visited.size < graph.adjacency.size) {
    let current = null;
    let currentDist = Infinity;

    for (const [nodeId, d] of dist.entries()) {
      if (!visited.has(nodeId) && d < currentDist) {
        current = nodeId;
        currentDist = d;
      }
    }

    if (!current) break;
    if (current === endId) break;

    visited.add(current);

    const neighbors = graph.adjacency.get(current) || [];
    for (const edge of neighbors) {
      if (visited.has(edge.to)) continue;

      const alt = currentDist + edge.weight;
      if (alt < dist.get(edge.to)) {
        dist.set(edge.to, alt);
        prev.set(edge.to, current);
      }
    }
  }

  if (dist.get(endId) === Infinity) return null;

  const pathIds = [];
  let cursor = endId;

  while (cursor) {
    pathIds.unshift(cursor);
    cursor = prev.get(cursor);
  }

  return {
    pathIds,
    distanceMeters: dist.get(endId),
  };
}

function materializePath(graph, pathIds) {
  const nodeById = new Map(graph.nodes.map((n) => [n.id, n]));
  return pathIds.map((id) => nodeById.get(id)?.coord).filter(Boolean);
}

function getConnectedComponents(graph) {
  const components = [];
  const nodeToComponent = new Map();
  const visited = new Set();

  for (const node of graph.nodes) {
    if (visited.has(node.id)) continue;

    const stack = [node.id];
    const componentNodeIds = [];

    while (stack.length) {
      const current = stack.pop();
      if (visited.has(current)) continue;

      visited.add(current);
      componentNodeIds.push(current);
      nodeToComponent.set(current, components.length);

      const neighbors = graph.adjacency.get(current) || [];
      for (const edge of neighbors) {
        if (!visited.has(edge.to)) {
          stack.push(edge.to);
        }
      }
    }

    components.push(componentNodeIds);
  }

  return { components, nodeToComponent };
}

function findNearestBridge(graph, startId, endId) {
  const { components, nodeToComponent } = getConnectedComponents(graph);

  const startCompIndex = nodeToComponent.get(startId);
  const endCompIndex = nodeToComponent.get(endId);

  if (
    startCompIndex == null ||
    endCompIndex == null ||
    startCompIndex === endCompIndex
  ) {
    return null;
  }

  const startComp = components[startCompIndex];
  const endComp = components[endCompIndex];
  const nodeById = new Map(graph.nodes.map((n) => [n.id, n]));

  let best = null;

  for (const aId of startComp) {
    const aNode = nodeById.get(aId);
    if (!aNode) continue;

    for (const bId of endComp) {
      const bNode = nodeById.get(bId);
      if (!bNode) continue;

      const d = metersBetween(aNode.coord, bNode.coord);

      if (!best || d < best.distanceMeters) {
        best = {
          fromNodeId: aId,
          toNodeId: bId,
          fromCoord: aNode.coord,
          toCoord: bNode.coord,
          distanceMeters: d,
        };
      }
    }
  }

  return best;
}

function dedupeConsecutiveCoords(coords) {
  if (!coords.length) return coords;
  const result = [coords[0]];

  for (let i = 1; i < coords.length; i++) {
    const prev = result[result.length - 1];
    const curr = coords[i];
    if (coordKey(prev) !== coordKey(curr)) {
      result.push(curr);
    }
  }

  return result;
}

export default function RouteNavigator({
  L,
  map,
  data,
  initialDestinationLabel = "",
}) {
  const navigate = useNavigate();
  const location = useLocation();
  const { startNode, endNode } = useParams();

  const routeLayerRef = useRef(null);
  const connectorLayerRef = useRef(null);
  const bridgeLayerRef = useRef(null);
  const markerLayerRef = useRef(null);

  const [fromValue, setFromValue] = useState("");
  const [toValue, setToValue] = useState("");
  const [routeInfo, setRouteInfo] = useState("");

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false
  );

  const [isCollapsed, setIsCollapsed] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= 768 : false
  );

  const features = data?.features || [];

  const locations = useMemo(() => {
    return features
      .filter(isNamedPoint)
      .map((feature, index) => ({
        id: String(feature.id ?? index),
        name: getLabel(feature),
        coord: feature.geometry.coordinates,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [features]);

  const graph = useMemo(() => buildGraph(features), [features]);

  const fromOptions = useMemo(() => {
    return locations.map((loc) => ({
      // GeoJSON ids are not reliable here, so derive a stable unique value from the label + coordinates.
      value: `place:${optionKey(loc)}`,
      label: loc.name,
      coord: loc.coord,
    }));
  }, [locations]);

  const toOptions = useMemo(() => {
    return locations.map((loc) => ({
      // GeoJSON ids are not reliable here, so derive a stable unique value from the label + coordinates.
      value: `place:${optionKey(loc)}`,
      label: loc.name,
      coord: loc.coord,
    }));
  }, [locations]);

  const optionsBySlug = useMemo(() => {
    const map = new Map();

    for (const option of [...fromOptions, ...toOptions]) {
      const key = slugifyLabel(option.label);
      const bucket = map.get(key) || [];
      bucket.push(option);
      map.set(key, bucket);
    }

    return map;
  }, [fromOptions, toOptions]);

  function resolveOption(value, options) {
    return options.find((o) => o.value === value) || null;
  }

  function resolveOptionFromParam(paramValue, options) {
    if (!paramValue) return null;

    const decodedParam = decodeURIComponent(paramValue);
    const normalizedParam = slugifyLabel(decodedParam);
    if (!normalizedParam) return null;

    const exactMatch = options.find(
      (option) => option.label.trim().toLowerCase() === decodedParam.trim().toLowerCase()
    );
    if (exactMatch) {
      return exactMatch;
    }

    const slugMatches = optionsBySlug.get(normalizedParam) || [];
    if (slugMatches.length) {
      return (
        options.find((option) => option.value === slugMatches[0].value) ||
        slugMatches[0]
      );
    }

    return null;
  }

  useEffect(() => {
    if (!initialDestinationLabel || !toOptions.length) return;

    const normalizedTarget = initialDestinationLabel.trim().toLowerCase();
    const matched = toOptions.find(
      (option) => option.label.trim().toLowerCase() === normalizedTarget
    );

    if (matched) {
      setToValue(matched.value);
      setIsCollapsed(false);
    }
  }, [initialDestinationLabel, toOptions]);

  useEffect(() => {
    if (!fromOptions.length || !toOptions.length) return;

    const nextFrom = resolveOptionFromParam(startNode, fromOptions);
    const nextTo = resolveOptionFromParam(endNode, toOptions);

    if (startNode) {
      setFromValue((current) => (current === nextFrom?.value ? current : nextFrom?.value || ""));
    } else {
      setFromValue((current) => (current ? "" : current));
    }

    if (endNode) {
      setToValue((current) => (current === nextTo?.value ? current : nextTo?.value || ""));
    } else if (!initialDestinationLabel) {
      setToValue((current) => (current ? "" : current));
    }

    if (nextFrom || nextTo) {
      setIsCollapsed(false);
    }
  }, [
    startNode,
    endNode,
    fromOptions,
    toOptions,
    optionsBySlug,
    initialDestinationLabel,
  ]);

  useEffect(() => {
    const from = resolveOption(fromValue, fromOptions);
    const to = resolveOption(toValue, toOptions);
    const currentPath = location.pathname;

    if (from && to) {
      const nextPath = `/map/${slugifyLabel(from.label)}/${slugifyLabel(to.label)}`;
      if (currentPath !== nextPath) {
        navigate(nextPath, { replace: true });
      }
      return;
    }

    if (!fromValue && !toValue && currentPath !== "/map") {
      navigate("/map", { replace: true });
    }
  }, [fromValue, toValue, fromOptions, toOptions, location.pathname, navigate]);

  useEffect(() => {
    function handleResize() {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
    }

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!map || !L) return;

    if (!routeLayerRef.current) {
      routeLayerRef.current = L.layerGroup().addTo(map);
    }

    if (!connectorLayerRef.current) {
      connectorLayerRef.current = L.layerGroup().addTo(map);
    }

    if (!bridgeLayerRef.current) {
      bridgeLayerRef.current = L.layerGroup().addTo(map);
    }

    if (!markerLayerRef.current) {
      markerLayerRef.current = L.layerGroup().addTo(map);
    }

    return () => {
      if (routeLayerRef.current) {
        routeLayerRef.current.remove();
        routeLayerRef.current = null;
      }
      if (connectorLayerRef.current) {
        connectorLayerRef.current.remove();
        connectorLayerRef.current = null;
      }
      if (bridgeLayerRef.current) {
        bridgeLayerRef.current.remove();
        bridgeLayerRef.current = null;
      }
      if (markerLayerRef.current) {
        markerLayerRef.current.remove();
        markerLayerRef.current = null;
      }
    };
  }, [L, map]);

  useEffect(() => {
    if (!map || !L || !graph?.nodes?.length) return;
    if (
      !routeLayerRef.current ||
      !connectorLayerRef.current ||
      !bridgeLayerRef.current ||
      !markerLayerRef.current
    ) {
      return;
    }

    routeLayerRef.current.clearLayers();
    connectorLayerRef.current.clearLayers();
    bridgeLayerRef.current.clearLayers();
    markerLayerRef.current.clearLayers();
    setRouteInfo("");

    const from = resolveOption(fromValue, fromOptions);
    const to = resolveOption(toValue, toOptions);

    if (!from || !to) return;

    if (from.value === to.value) {
      setRouteInfo("Choose different source and destination.");
      return;
    }

    const startSnap = nearestPointOnGraph(from.coord, graph.lines, graph.nodes);
    const endSnap = nearestPointOnGraph(to.coord, graph.lines, graph.nodes);

    if (!startSnap || !endSnap) {
      setRouteInfo("Unable to snap route to path network.");
      return;
    }

    const snapWarning =
      startSnap.distanceToLine > SNAP_MAX_METERS ||
      endSnap.distanceToLine > SNAP_MAX_METERS
        ? " • used nearest mapped path"
        : "";

    let result = shortestPath(graph, startSnap.nodeId, endSnap.nodeId);
    let networkCoords = [];
    let bridgeDistance = 0;
    let usedBridge = false;

    if (result) {
      networkCoords = materializePath(graph, result.pathIds);
    } else {
      const bridge = findNearestBridge(graph, startSnap.nodeId, endSnap.nodeId);

      if (bridge) {
        const firstLeg = shortestPath(
          graph,
          startSnap.nodeId,
          bridge.fromNodeId
        );
        const secondLeg = shortestPath(graph, bridge.toNodeId, endSnap.nodeId);

        const firstCoords = firstLeg
          ? materializePath(graph, firstLeg.pathIds)
          : [startSnap.nodeCoord, bridge.fromCoord];

        const secondCoords = secondLeg
          ? materializePath(graph, secondLeg.pathIds)
          : [bridge.toCoord, endSnap.nodeCoord];

        networkCoords = dedupeConsecutiveCoords([
          ...firstCoords,
          bridge.fromCoord,
          bridge.toCoord,
          ...secondCoords,
        ]);

        bridgeDistance = bridge.distanceMeters;
        usedBridge = true;

        L.polyline(
          [toLatLng(bridge.fromCoord), toLatLng(bridge.toCoord)],
          BRIDGE_STYLE
        )
          .bindTooltip("Bridged disconnected path sections", {
            direction: "top",
          })
          .addTo(bridgeLayerRef.current);
      } else {
        networkCoords = [startSnap.nodeCoord, endSnap.nodeCoord];
        bridgeDistance = metersBetween(startSnap.nodeCoord, endSnap.nodeCoord);
        usedBridge = true;

        L.polyline(
          [toLatLng(startSnap.nodeCoord), toLatLng(endSnap.nodeCoord)],
          BRIDGE_STYLE
        )
          .bindTooltip("Fallback bridge between disconnected paths", {
            direction: "top",
          })
          .addTo(bridgeLayerRef.current);
      }
    }

    if (metersBetween(from.coord, startSnap.nodeCoord) > 1) {
      L.polyline(
        [toLatLng(from.coord), toLatLng(startSnap.nodeCoord)],
        CONNECTOR_STYLE
      ).addTo(connectorLayerRef.current);
    }

    if (networkCoords.length >= 2) {
      L.polyline(networkCoords.map(toLatLng), ROUTE_STYLE).addTo(
        routeLayerRef.current
      );
    }

    if (metersBetween(endSnap.nodeCoord, to.coord) > 1) {
      L.polyline(
        [toLatLng(endSnap.nodeCoord), toLatLng(to.coord)],
        CONNECTOR_STYLE
      ).addTo(connectorLayerRef.current);
    }

    L.circleMarker(toLatLng(from.coord), {
      radius: 8,
      color: "#22C55E",
      weight: 2,
      fillColor: "#22C55E",
      fillOpacity: 0.95,
    })
      .bindTooltip(`From: ${from.label}`, { direction: "top" })
      .addTo(markerLayerRef.current);

    L.circleMarker(toLatLng(to.coord), {
      radius: 8,
      color: "#EF4444",
      weight: 2,
      fillColor: "#EF4444",
      fillOpacity: 0.95,
    })
      .bindTooltip(`To: ${to.label}`, { direction: "top" })
      .addTo(markerLayerRef.current);

    const boundsCoords = dedupeConsecutiveCoords([
      from.coord,
      startSnap.nodeCoord,
      ...networkCoords,
      endSnap.nodeCoord,
      to.coord,
    ]).map(toLatLng);

    if (boundsCoords.length >= 2) {
      map.fitBounds(boundsCoords, { padding: [60, 60] });
    }

    const networkDistance =
      result?.distanceMeters ??
      networkCoords.reduce((sum, coord, idx) => {
        if (idx === 0) return 0;
        return sum + metersBetween(networkCoords[idx - 1], coord);
      }, 0);

    const totalDistance =
      networkDistance +
      bridgeDistance +
      metersBetween(from.coord, startSnap.nodeCoord) +
      metersBetween(endSnap.nodeCoord, to.coord);

    setRouteInfo(
      `${from.label} → ${to.label} • ${(totalDistance / 1000).toFixed(2)} km${
        usedBridge ? " • bridged route" : ""
      }${snapWarning}`
    );
  }, [L, map, graph, fromValue, toValue, fromOptions, toOptions]);

  return (
    <div
      style={{
        position: "absolute",
        top: 16,
        right: isMobile ? 16 : 70,
        left: isMobile ? 16 : "auto",
        zIndex: 700,
        width: isMobile ? "auto" : 320,
        maxWidth: isMobile ? "none" : 320,
        background: "rgba(7, 15, 25, 0.92)",
        border: "1px solid rgba(56, 189, 248, 0.25)",
        borderRadius: 14,
        padding: 14,
        boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
        backdropFilter: "blur(10px)",
        color: "#E5EEF8",
        fontFamily: "monospace",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: isCollapsed ? 0 : 10,
          gap: 10,
        }}
      >
        <div style={{ fontSize: 12, fontWeight: 700 }}>
          ROUTE NAVIGATION
        </div>

        <button
          onClick={() => setIsCollapsed((prev) => !prev)}
          style={{
            background: "#0F172A",
            color: "#93C5FD",
            border: "1px solid #1E293B",
            borderRadius: 8,
            padding: "6px 10px",
            cursor: "pointer",
            fontFamily: "monospace",
            fontSize: 11,
            minWidth: 72,
          }}
        >
          {isCollapsed ? "Open" : "Hide"}
        </button>
      </div>

      {isCollapsed && (
        <div
          style={{
            marginTop: 10,
            fontSize: 11,
            color: routeInfo ? "#E2E8F0" : "#64748B",
            background: "rgba(15,23,42,0.75)",
            borderRadius: 10,
            padding: "10px 12px",
            border: "1px solid rgba(148,163,184,0.12)",
          }}
        >
          {routeInfo || "Tap Open to select source and destination."}
        </div>
      )}

      {!isCollapsed && (
        <div style={{ display: "grid", gap: 10 }}>
          <div>
            <div style={{ fontSize: 11, marginBottom: 6, color: "#93C5FD" }}>
              FROM
            </div>
            <select
              value={fromValue}
              onChange={(e) => setFromValue(e.target.value)}
              style={{
                width: "100%",
                background: "#0F172A",
                color: "#E2E8F0",
                border: "1px solid #1E293B",
                borderRadius: 10,
                padding: "10px 12px",
                outline: "none",
              }}
            >
              <option value="">Select source</option>
              {fromOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <div style={{ fontSize: 11, marginBottom: 6, color: "#93C5FD" }}>
              TO
            </div>
            <select
              value={toValue}
              onChange={(e) => setToValue(e.target.value)}
              style={{
                width: "100%",
                background: "#0F172A",
                color: "#E2E8F0",
                border: "1px solid #1E293B",
                borderRadius: 10,
                padding: "10px 12px",
                outline: "none",
              }}
            >
              <option value="">Select destination</option>
              {toOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div style={{ display: "flex", gap: 8 }}>
            <button
              onClick={() => {
                const a = fromValue;
                setFromValue(toValue);
                setToValue(a);
              }}
              style={{
                flex: 1,
                background: "#082F49",
                color: "#7DD3FC",
                border: "1px solid #0EA5E9",
                borderRadius: 10,
                padding: "10px 12px",
                cursor: "pointer",
                fontFamily: "monospace",
              }}
            >
              Swap
            </button>

            <button
              onClick={() => {
                setFromValue("");
                setToValue("");
                setRouteInfo("");
                routeLayerRef.current?.clearLayers();
                connectorLayerRef.current?.clearLayers();
                bridgeLayerRef.current?.clearLayers();
                markerLayerRef.current?.clearLayers();
              }}
              style={{
                flex: 1,
                background: "#3F0D12",
                color: "#FCA5A5",
                border: "1px solid #7F1D1D",
                borderRadius: 10,
                padding: "10px 12px",
                cursor: "pointer",
                fontFamily: "monospace",
              }}
            >
              Clear
            </button>
          </div>

          <div
            style={{
              minHeight: 38,
              fontSize: 11,
              lineHeight: 1.5,
              color: routeInfo ? "#E2E8F0" : "#64748B",
              background: "rgba(15,23,42,0.75)",
              borderRadius: 10,
              padding: "10px 12px",
              border: "1px solid rgba(148,163,184,0.12)",
            }}
          >
            {routeInfo ||
              "Select source and destination to compute route through mapped paths."}
          </div>
        </div>
      )}
    </div>
  );
}
