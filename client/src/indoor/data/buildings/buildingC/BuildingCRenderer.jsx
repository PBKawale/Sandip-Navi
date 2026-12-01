import React, { useState, useRef, useEffect, lazy, Suspense, useMemo, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { buildingCBasement } from "./buildingCBasement.js";
import { buildingCGround }   from "./buildingCGround.js";
import { buildingCFirst }    from "./buildingCFirst.js";
import { buildingCSecond }   from "./buildingCSecond.js";

const EnhancedFloorPlan = lazy(() => import("../enhanced_floor_plan.jsx"));

// ─── Floor definitions (basement first) ─────────────────────────────────────
const FLOORS = [
  { id: "basement", label: "Basement (CL)", layout: buildingCBasement },
  { id: "ground",   label: "Ground Floor",  layout: buildingCGround   },
  { id: "first",    label: "First Floor",   layout: buildingCFirst    },
  { id: "second",   label: "Second Floor",  layout: buildingCSecond   },
];

// ─── Cross-floor stair edges ─────────────────────────────────────────────────
const CROSS_FLOOR_EDGES = [
  { id: "cross-b-g", from: "STAIRS_B",  to: "STAIRS_G2", weight: 1 },
  { id: "cross-g-f", from: "STAIRS_G2", to: "STAIRS_F1", weight: 1 },
  { id: "cross-f-s", from: "STAIRS_F1", to: "STAIRS_F2", weight: 1 },
];

// ─── Stair bridge config ─────────────────────────────────────────────────────
const STAIR_BRIDGES = [
  {
    crossEdgeId: "cross-b-g",
    topFloorId:  "basement",
    botFloorId:  "ground",
    topStairId:  "STAIRS_B",
    botStairId:  "STAIRS_G2",
  },
  {
    crossEdgeId: "cross-g-f",
    topFloorId:  "ground",
    botFloorId:  "first",
    topStairId:  "STAIRS_G2",
    botStairId:  "STAIRS_F1",
  },
  {
    crossEdgeId: "cross-f-s",
    topFloorId:  "first",
    botFloorId:  "second",
    topStairId:  "STAIRS_F1",
    botStairId:  "STAIRS_F2",
  },
];

// ─── Geometry helpers ────────────────────────────────────────────────────────
function distance(p1, p2) {
  const dx = p2[0] - p1[0], dy = p2[1] - p1[1];
  return Math.sqrt(dx * dx + dy * dy);
}

function useIsMobile(breakpoint = 1000) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth <= breakpoint : false
  );
  useEffect(() => {
    const handler = () => setIsMobile(window.innerWidth <= breakpoint);
    window.addEventListener("resize", handler);
    window.addEventListener("orientationchange", handler);
    return () => {
      window.removeEventListener("resize", handler);
      window.removeEventListener("orientationchange", handler);
    };
  }, [breakpoint]);
  return isMobile;
}

function getShapeCenter(shape) {
  switch (shape.type) {
    case "rect":    return [shape.x + shape.w / 2, shape.y + shape.h / 2];
    case "circle":  return [shape.cx, shape.cy];
    case "polygon": {
      if (!shape.points?.length) return [0, 0];
      let sx = 0, sy = 0;
      for (const [x, y] of shape.points) { sx += x; sy += y; }
      return [sx / shape.points.length, sy / shape.points.length];
    }
    default: return [0, 0];
  }
}
function polylineLength(pts) {
  if (!pts || pts.length < 2) return 0;
  let sum = 0;
  for (let i = 1; i < pts.length; i++) sum += distance(pts[i - 1], pts[i]);
  return sum;
}
function normalizeEdgePoints(edge, nodeById) {
  if (edge?.points?.length >= 2) return edge.points;

  const a = nodeById.get(edge.from);
  const b = nodeById.get(edge.to);
  if (!a || !b) return [];

  const [ax, ay] = getShapeCenter(a);
  const [bx, by] = getShapeCenter(b);

  if (Math.abs(ax - bx) < 1 || Math.abs(ay - by) < 1) return [[ax, ay], [bx, by]];

  const isPassage = (n) =>
    (n.id    && n.id.toLowerCase().includes("passage")) ||
    (n.label && n.label.toLowerCase().includes("passage"));

  // Room ↔ Passage: go vertical from room to passage level, then horizontal
  if (isPassage(a) || isPassage(b)) {
    const [rx, ry] = isPassage(a) ? [bx, by] : [ax, ay];
    const [px, py] = isPassage(a) ? [ax, ay] : [bx, by];
    return [[rx, ry], [rx, py], [px, py]];
  }

  // Vertical-first L-shape for all other edges
  return [[ax, ay], [ax, by], [bx, by]];
}
// ─── Graph + pathfinding ─────────────────────────────────────────────────────
function buildMergedGraph(floors, crossEdges) {
  const nodeById = new Map();
  const allEdges = [...crossEdges];
  for (const floor of floors) {
    for (const n of floor.layout.nodes) nodeById.set(n.id, n);
    for (const e of floor.layout.edges)  allEdges.push(e);
  }
  const adj = new Map();
  for (const [id] of nodeById) adj.set(id, []);
  for (const e of allEdges) {
    if (!adj.has(e.from) || !adj.has(e.to)) continue;
    const pts = normalizeEdgePoints(e, nodeById);
    const w   = e.weight ?? polylineLength(pts) ?? 1;
    adj.get(e.from).push({ to: e.to,   edgeId: e.id, w });
    adj.get(e.to  ).push({ to: e.from, edgeId: e.id, w });
  }
  return { adj, nodeById };
}

function shortestPath(adj, start, end) {
  if (!start || !end) return { nodes: [], edges: [] };
  if (start === end)  return { nodes: [start], edges: [] };
  const dist = new Map(), prev = new Map(), visited = new Set();
  for (const k of adj.keys()) dist.set(k, Infinity);
  dist.set(start, 0);
  while (true) {
    let u = null, best = Infinity;
    for (const [n, d] of dist) if (!visited.has(n) && d < best) { best = d; u = n; }
    if (!u || u === end) break;
    visited.add(u);
    for (const { to, edgeId, w } of adj.get(u) || []) {
      if (visited.has(to)) continue;
      const alt = dist.get(u) + w;
      if (alt < dist.get(to)) { dist.set(to, alt); prev.set(to, { node: u, edgeId }); }
    }
  }
  if (!prev.has(end)) return { nodes: [], edges: [] };
  const nodesPath = [], edgesPath = [];
  let cur = end;
  while (cur !== start) {
    nodesPath.push(cur);
    const p = prev.get(cur);
    edgesPath.push(p.edgeId);
    cur = p.node;
  }
  nodesPath.push(start);
  nodesPath.reverse();
  edgesPath.reverse();
  return { nodes: nodesPath, edges: edgesPath };
}

// ─── Stair Bridge visual component ───────────────────────────────────────────
function StairBridge({ bridge, topLayout, botLayout, active }) {
  const topStair = topLayout.nodes.find(n => n.id === bridge.topStairId);
  const botStair = botLayout.nodes.find(n => n.id === bridge.botStairId);

  const topPct = topStair
    ? ((topStair.x + topStair.w / 2) / topLayout.canvas.width) * 100
    : 50;
  const botPct = botStair
    ? ((botStair.x + botStair.w / 2) / botLayout.canvas.width) * 100
    : 50;

  const color      = active ? "#4ea1ff" : "rgba(255,255,255,0.18)";
  const glowFilter = active ? "drop-shadow(0 0 6px #4ea1ff)" : "none";

  return (
    <div style={{
      position: "relative",
      height: 56,
      background: active ? "rgba(78,161,255,0.04)" : "rgba(0,0,0,0.25)",
      borderTop:    "1px solid rgba(255,255,255,0.04)",
      borderBottom: "1px solid rgba(255,255,255,0.04)",
    }}>
      <svg width="100%" height="56" style={{ display: "block", overflow: "visible" }}>
        <line
          x1={`${topPct}%`} y1={0}
          x2={`${botPct}%`} y2={56}
          stroke={color}
          strokeWidth={active ? 2.5 : 1.5}
          strokeDasharray={active ? "0" : "6,5"}
          style={{ filter: glowFilter, transition: "stroke 300ms, filter 300ms" }}
        />
        <circle cx={`${topPct}%`} cy={2} r={5}
          fill={active ? "#4ea1ff" : "rgba(255,255,255,0.2)"}
          style={{ filter: glowFilter, transition: "fill 300ms" }} />
        <circle cx={`${botPct}%`} cy={54} r={5}
          fill={active ? "#4ea1ff" : "rgba(255,255,255,0.2)"}
          style={{ filter: glowFilter, transition: "fill 300ms" }} />
        <text
          x="50%" y="50%"
          textAnchor="middle" dominantBaseline="middle"
          fill={active ? "#4ea1ff" : "rgba(255,255,255,0.22)"}
          style={{ fontSize: 10, fontWeight: active ? 700 : 400, letterSpacing: 0.5, transition: "fill 300ms" }}
        >
          {active ? "▲  via Staircase  ▲" : "Staircase"}
        </text>
      </svg>
    </div>
  );
}

// ─── Component ───────────────────────────────────────────────────────────────
export function BuildingC() {
  const { startNode, endNode } = useParams();
  const navigate = useNavigate();
  const isMobile = useIsMobile(768);

  const [activeId, setActiveId] = useState(FLOORS[0].id);
  const sectionRefs = useRef({});

  const { adj, nodeById } = useMemo(
    () => buildMergedGraph(FLOORS, CROSS_FLOOR_EDGES),
    [],
  );

  const selectableByFloor = useMemo(() =>
    FLOORS.map(({ id, label, layout }) => ({
      floorId: id,
      floorLabel: label,
      nodes: layout.nodes.filter(n => n.selectable !== false && n.type !== "decoration"),
    })), []
  );

  // ── Start / end state — seeded from URL params ─────────────────────────────
  const [start, setStart] = useState(startNode ?? "");
  const [end,   setEnd  ] = useState(endNode   ?? "");

  useEffect(() => {
    setStart(startNode ?? "");
    setEnd(endNode     ?? "");
  }, [startNode, endNode]);

  // ── URL helpers ───────────────────────────────────────────────────────────
  const navTo = useCallback((s, e) => {
    if (s && e) navigate(`/buildingC/${s}/${e}`, { replace: true });
    else if (s) navigate(`/buildingC/${s}`,      { replace: true });
    else        navigate(`/buildingC`,            { replace: true });
  }, [navigate]);

  const applyStart = useCallback((id) => { setStart(id); setEnd(""); navTo(id, ""); }, [navTo]);
  const applyEnd   = useCallback((id) => { setEnd(id); navTo(start, id); }, [navTo, start]);
  const applyClear = useCallback(() => { setStart(""); setEnd(""); navTo("", ""); }, [navTo]);

  // ── Click-to-select ───────────────────────────────────────────────────────
  const handleNodeSelect = useCallback((id) => {
    if (!start || (start && end)) applyStart(id);
    else applyEnd(id);
  }, [start, end, applyStart, applyEnd]);

  // ── Path ──────────────────────────────────────────────────────────────────
  const path        = useMemo(() => shortestPath(adj, start, end), [adj, start, end]);
  const pathNodeSet = useMemo(() => new Set(path.nodes), [path.nodes]);
  const pathEdgeSet = useMemo(() => new Set(path.edges), [path.edges]);

  const perFloorPath = useMemo(() => {
    const result = {};
    for (const { id: floorId, layout } of FLOORS) {
      const floorNodeIds = new Set(layout.nodes.map(n => n.id));
      const floorEdgeIds = new Set(layout.edges.map(e => e.id));
      result[floorId] = {
        pathNodeIds: new Set([...pathNodeSet].filter(id => floorNodeIds.has(id))),
        pathEdgeIds: new Set([...pathEdgeSet].filter(id => floorEdgeIds.has(id))),
      };
    }
    return result;
  }, [pathNodeSet, pathEdgeSet]);

  const pathDisplay = useMemo(() => {
    if (!start || !end) return "Pick start + end";
    if (!path.nodes.length) return "No path found";
    return path.nodes
      .map(id => nodeById.get(id)?.label?.replace(/\n/g, " ") ?? id)
      .join(" → ");
  }, [start, end, path.nodes, nodeById]);

  // ── Scroll spy ────────────────────────────────────────────────────────────
  useEffect(() => {
    const observers = FLOORS.map(({ id }) => {
      const el = sectionRefs.current[id];
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveId(id); },
        { threshold: 0.25 },
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach(o => o?.disconnect());
  }, []);

  const scrollTo = (id) => {
    setActiveId(id);
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const selectStyle = {
    padding: "7px 10px",
    borderRadius: 8,
    border: "1px solid rgba(255,255,255,0.18)",
    background: "rgba(0,0,0,0.35)",
    color: "#fff",
    fontSize: 13,
    cursor: "pointer",
    minWidth: isMobile ? "unset" : 200,
    width: isMobile ? "100%" : "auto",
  };

  return (
    <div style={{
      fontFamily: "'Segoe UI', sans-serif",
      background: "#0c0c0c",
      color: "#fff",
      minHeight: "100vh",
    }}>

      {/* ── Header (Title + Selectors) - scrolls away ────────────────── */}
      <div style={{
        background: "rgba(12,12,12,0.95)",
        padding: isMobile ? "14px 14px 0" : "20px 20px 0",
      }}>
        <h2 style={{
          margin: "0 0 10px 0", fontSize: isMobile ? 18 : 22, fontWeight: 700,
          background: "linear-gradient(135deg, #4ea1ff, #64b5f6)",
          backgroundClip: "text", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>
          Building C — Indoor Navigator
        </h2>

        {/* ── Selectors ────────────────────────────────────────────── */}
        <div style={{
          display: "flex", flexWrap: "wrap", gap: 12,
          padding: "10px 0 16px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          flexDirection: isMobile ? "column" : "row",
          alignItems: isMobile ? "stretch" : "center",
        }}>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", flex: 1 }}>
            {/* Start */}
            <label style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 13, fontWeight: 600, flex: 1, minWidth: isMobile ? "100%" : "unset" }}>
              <span style={{ color: "#2ecc71" }}>▶ Start:</span>
              <select value={start} onChange={e => applyStart(e.target.value)} style={selectStyle}>
                <option value="">-- select --</option>
                {selectableByFloor.map(({ floorLabel, nodes }) => (
                  <optgroup key={floorLabel} label={floorLabel}>
                    {nodes.map(n => (
                      <option key={n.id} value={n.id}>
                        {n.label?.replace(/\n/g, " ") ?? n.id}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>

            {/* End */}
            <label style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 13, fontWeight: 600, flex: 1, minWidth: isMobile ? "100%" : "unset" }}>
              <span style={{ color: "#e74c3c" }}>■ End:</span>
              <select value={end} onChange={e => applyEnd(e.target.value)} style={selectStyle}>
                <option value="">-- select --</option>
                {selectableByFloor.map(({ floorLabel, nodes }) => (
                  <optgroup key={floorLabel} label={floorLabel}>
                    {nodes.map(n => (
                      <option key={n.id} value={n.id}>
                        {n.label?.replace(/\n/g, " ") ?? n.id}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
          </div>

          <div style={{ display: "flex", gap: 12, alignItems: "center", width: isMobile ? "100%" : "auto", justifyContent: isMobile ? "space-between" : "flex-start" }}>
            {/* Clear */}
            <button onClick={applyClear} style={{
              padding: "7px 16px", borderRadius: 8, border: "none",
              background: "rgba(231,76,60,0.18)", color: "#e74c3c",
              fontSize: 13, fontWeight: 600, cursor: "pointer",
            }}>
              Clear
            </button>

            {/* Click hint - hidden on mobile */}
            <div style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.4)",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 8,
              padding: "6px 12px",
              lineHeight: 1.5,
              whiteSpace: "nowrap",
              display: isMobile ? "none" : "block",
            }}>
              {!start ? "Click a room to set Start" : !end ? "Click a room to set End" : "Click any room to reset"}
            </div>
          </div>

          {/* Path summary */}
          <div style={{
            marginLeft: isMobile ? 0 : "auto",
            fontSize: 11,
            color: "rgba(255,255,255,0.6)",
            background: "rgba(78,161,255,0.08)",
            border: "1px solid rgba(78,161,255,0.25)",
            borderRadius: 8,
            padding: "6px 12px",
            maxWidth: isMobile ? "100%" : 420,
            lineHeight: 1.5,
            width: isMobile ? "100%" : "auto",
          }}>
            {pathDisplay}
          </div>
        </div>
      </div>

      {/* ── Sticky Floor Tabs ────────────────────────────────────────── */}
      <div style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(12,12,12,0.98)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
        padding: "0 14px",
      }}>
        <div style={{ 
          display: "flex", 
          gap: 4, 
          overflowX: "auto", 
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}>
          <style dangerouslySetInnerHTML={{__html: `div::-webkit-scrollbar { display: none; }` }} />
          {FLOORS.map(({ id, label }) => {
            const active = id === activeId;
            const hasPathSegment =
              perFloorPath[id]?.pathNodeIds.size > 0 ||
              perFloorPath[id]?.pathEdgeIds.size > 0;
            return (
              <button key={id} onClick={() => scrollTo(id)} style={{
                padding: isMobile ? "12px 14px" : "14px 22px", border: "none",
                borderRadius: "8px 8px 0 0",
                background: active ? "rgba(78,161,255,0.1)" : "transparent",
                color: active ? "#4ea1ff" : "rgba(255,255,255,0.45)",
                fontSize: isMobile ? 11 : 13, fontWeight: active ? 700 : 400,
                cursor: "pointer", whiteSpace: "nowrap",
                borderBottom: active ? "3px solid #4ea1ff" : "3px solid transparent",
                transition: "all 150ms",
                position: "relative",
              }}>
                {label}
                {hasPathSegment && (
                  <span style={{
                    position: "absolute", top: 8, right: 8,
                    width: 6, height: 6, borderRadius: "50%",
                    background: "#4ea1ff",
                    boxShadow: "0 0 6px #4ea1ff",
                  }} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Floor sections with stair bridges ───────────────────────── */}
      {FLOORS.map(({ id, label, layout }) => {
        const bridge      = STAIR_BRIDGES.find(b => b.topFloorId === id);
        const bridgeActive = bridge ? pathEdgeSet.has(bridge.crossEdgeId) : false;
        const nextFloor   = bridge ? FLOORS.find(f => f.id === bridge.botFloorId) : null;

        return (
          <React.Fragment key={id}>
            <section ref={el => { sectionRefs.current[id] = el; }}>
              <div style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: isMobile ? "8px 14px" : "12px 20px",
                background: "rgba(78,161,255,0.05)",
                borderTop: "1px solid rgba(78,161,255,0.12)",
              }}>
                <span style={{
                  background: "rgba(78,161,255,0.18)", border: "1px solid rgba(78,161,255,0.4)",
                  borderRadius: 8, padding: "4px 14px",
                  fontSize: 13, fontWeight: 700, color: "#4ea1ff",
                }}>
                  {label}
                </span>
                {perFloorPath[id]?.pathNodeIds.size > 0 && (
                  <span style={{ fontSize: 11, color: "rgba(78,161,255,0.7)" }}>
                    {[...perFloorPath[id].pathNodeIds]
                      .map(nid => layout.nodes.find(n => n.id === nid)?.label?.replace(/\n/g, " ") ?? nid)
                      .join(" → ")}
                  </span>
                )}
              </div>

              <div style={{ minHeight: 0 }}>
                <Suspense fallback={
                  <div style={{ padding: 40, color: "rgba(255,255,255,0.3)" }}>
                    Loading {label}...
                  </div>
                }>
                  <EnhancedFloorPlan
                    layoutJson={layout}
                    externalStartNodeId={start}
                    externalEndNodeId={end}
                    externalPathNodeIds={perFloorPath[id]?.pathNodeIds}
                    externalPathEdgeIds={perFloorPath[id]?.pathEdgeIds}
                    onExternalNodeClick={handleNodeSelect}
                  />
                </Suspense>
              </div>
            </section>

            {bridge && nextFloor && (
              <StairBridge
                bridge={bridge}
                topLayout={layout}
                botLayout={nextFloor.layout}
                active={bridgeActive}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
