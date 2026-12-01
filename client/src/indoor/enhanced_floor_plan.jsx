  import React, { useMemo, useState, useCallback, useRef, useEffect } from "react";

  // ========== GEOMETRY HELPERS ==========

  function distance(p1, p2) {
    const dx = p2[0] - p1[0];
    const dy = p2[1] - p1[1];
    return Math.sqrt(dx * dx + dy * dy);
  }

  function getShapeCenter(shape) {
    switch (shape.type) {
      case "rect":
        return [shape.x + shape.w / 2, shape.y + shape.h / 2];
      case "circle":
        return [shape.cx, shape.cy];
      case "polygon":
        if (!shape.points || shape.points.length === 0) return [0, 0];
        let sumX = 0, sumY = 0;
        for (const [x, y] of shape.points) { sumX += x; sumY += y; }
        return [sumX / shape.points.length, sumY / shape.points.length];
      case "arc":
        return [shape.cx, shape.cy];
      default:
        return [0, 0];
    }
  }

  function polylineLength(pts) {
    if (!pts || pts.length < 2) return 0;
    let sum = 0;
    for (let i = 1; i < pts.length; i++) sum += distance(pts[i - 1], pts[i]);
    return sum;
  }

  function normalizeEdgePoints(edge, nodeById) {
    if (edge?.points && Array.isArray(edge.points) && edge.points.length >= 2) return edge.points;

    const a = nodeById.get(edge.from);
    const b = nodeById.get(edge.to);
    if (!a || !b) return [];

    const [ax, ay] = getShapeCenter(a);
    const [bx, by] = getShapeCenter(b);
    const mx = (ax + bx) / 2;

    if (Math.abs(ax - bx) < 1 || Math.abs(ay - by) < 1) {
      return [[ax, ay], [bx, by]];
    }

    return [[ax, ay], [mx, ay], [mx, by], [bx, by]];
  }

  function pointsToPath(points) {
    if (!points?.length) return "";
    const [x0, y0] = points[0];
    const rest = points.slice(1).map(([x, y]) => `L ${x} ${y}`).join(" ");
    return `M ${x0} ${y0} ${rest}`;
  }

  // ========== MULTILINE TEXT HELPER ==========

  function MultilineText({ x, y, label, fontSize = 13 }) {
    const lines = String(label ?? "").split("\n");
    const lineHeight = fontSize * 1.3;
    const totalHeight = lineHeight * lines.length;
    const startY = y - totalHeight / 2 + lineHeight / 2;

    return (
      <text
        x={x}
        textAnchor="middle"
        fill="rgba(255,255,255,0.92)"
        style={{ fontSize, userSelect: "none", fontWeight: 500 }}
      >
        {lines.map((line, i) => (
          <tspan key={i} x={x} y={startY + i * lineHeight}>
            {line}
          </tspan>
        ))}
      </text>
    );
  }

  // ========== SHAPE RENDERERS ==========

  function renderRect(shape, isStart, isEnd, onPath, onClick) {
    const stroke = isStart ? "#2ecc71" : isEnd ? "#e74c3c" : "rgba(255,255,255,0.75)";
    const fill = onPath ? "rgba(78,161,255,0.18)" : "rgba(255,255,255,0.06)";
    return (
      <g key={shape.id} onClick={onClick} style={{ cursor: "pointer" }}>
        <rect x={shape.x} y={shape.y} width={shape.w} height={shape.h} rx={shape.rx ?? 12} ry={shape.ry ?? 12} fill={fill} stroke={stroke} strokeWidth={3} />
        <MultilineText x={shape.x + shape.w / 2} y={shape.y + shape.h / 2} label={shape.label ?? shape.id} />
        {(isStart || isEnd) && <text x={shape.x + shape.w - 12} y={shape.y + 14} textAnchor="end" dominantBaseline="middle" fill={isStart ? "#2ecc71" : "#e74c3c"} style={{ fontSize: 11, fontWeight: 900, userSelect: "none" }}>{isStart ? "S" : "E"}</text>}
      </g>
    );
  }

  function renderCircle(shape, isStart, isEnd, onPath, onClick) {
    const stroke = isStart ? "#2ecc71" : isEnd ? "#e74c3c" : "rgba(255,255,255,0.75)";
    const fill = onPath ? "rgba(78,161,255,0.18)" : "rgba(255,255,255,0.06)";
    return (
      <g key={shape.id} onClick={onClick} style={{ cursor: "pointer" }}>
        <circle cx={shape.cx} cy={shape.cy} r={shape.r} fill={fill} stroke={stroke} strokeWidth={3} />
        <MultilineText x={shape.cx} y={shape.cy} label={shape.label ?? shape.id} />
        {(isStart || isEnd) && <circle cx={shape.cx + shape.r - 12} cy={shape.cy - shape.r + 14} r={7} fill={isStart ? "#2ecc71" : "#e74c3c"} />}
      </g>
    );
  }

  function renderPolygon(shape, isStart, isEnd, onPath, onClick) {
    const stroke = isStart ? "#2ecc71" : isEnd ? "#e74c3c" : "rgba(255,255,255,0.75)";
    const fill = onPath ? "rgba(78,161,255,0.18)" : "rgba(255,255,255,0.06)";
    if (!shape.points || shape.points.length < 2) return null;
    const pointsStr = shape.points.map(([x, y]) => `${x},${y}`).join(" ");
    const [cx, cy] = getShapeCenter(shape);
    return (
      <g key={shape.id} onClick={onClick} style={{ cursor: "pointer" }}>
        <polygon points={pointsStr} fill={fill} stroke={stroke} strokeWidth={3} strokeLinejoin="round" />
        <MultilineText x={cx} y={cy} label={shape.label ?? shape.id} />
        {(isStart || isEnd) && <circle cx={shape.points[0][0]} cy={shape.points[0][1] - 12} r={6} fill={isStart ? "#2ecc71" : "#e74c3c"} />}
      </g>
    );
  }

  function renderArc(shape, isStart, isEnd, onPath, onClick) {
    const stroke = isStart ? "#2ecc71" : isEnd ? "#e74c3c" : "rgba(255,255,255,0.75)";
    const fill = onPath ? "rgba(78,161,255,0.18)" : "rgba(255,255,255,0.06)";
    const { cx, cy, r, startAngle = 0, endAngle = Math.PI * 2 } = shape;
    const start = (startAngle * Math.PI) / 180;
    const end = (endAngle * Math.PI) / 180;
    const x1 = cx + r * Math.cos(start);
    const y1 = cy + r * Math.sin(start);
    const x2 = cx + r * Math.cos(end);
    const y2 = cy + r * Math.sin(end);
    const largeArc = end - start > Math.PI ? 1 : 0;
    const pathData = `M ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2}`;
    return (
      <g key={shape.id} onClick={onClick} style={{ cursor: "pointer" }}>
        <path d={pathData} fill={fill} stroke={stroke} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
        <MultilineText x={cx} y={cy} label={shape.label ?? shape.id} />
      </g>
    );
  }

  function renderShape(shape, isStart, isEnd, onPath, onClick) {
    switch (shape.type) {
      case "rect": return renderRect(shape, isStart, isEnd, onPath, onClick);
      case "circle": return renderCircle(shape, isStart, isEnd, onPath, onClick);
      case "polygon": return renderPolygon(shape, isStart, isEnd, onPath, onClick);
      case "arc": return renderArc(shape, isStart, isEnd, onPath, onClick);
      default: return null;
    }
  }

  // ========== GRAPH & PATHFINDING ==========

  function buildGraph(nodes, edges, nodeById) {
    const adj = new Map();
    for (const n of nodes) adj.set(n.id, []);
    for (const e of edges) {
      const pts = normalizeEdgePoints(e, nodeById);
      const w = e.weight ?? polylineLength(pts);
      if (!adj.has(e.from) || !adj.has(e.to)) continue;
      adj.get(e.from).push({ to: e.to, edgeId: e.id, w });
      adj.get(e.to).push({ to: e.from, edgeId: e.id, w });
    }
    return adj;
  }

  function shortestPath(adj, start, end) {
    if (!start || !end) return { nodes: [], edges: [] };
    if (start === end) return { nodes: [start], edges: [] };
    const dist = new Map();
    const prev = new Map();
    const visited = new Set();
    for (const k of adj.keys()) dist.set(k, Infinity);
    dist.set(start, 0);
    while (true) {
      let u = null, best = Infinity;
      for (const [node, d] of dist.entries()) {
        if (!visited.has(node) && d < best) { best = d; u = node; }
      }
      if (u == null || u === end) break;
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

  // ========== MOBILE DETECTION HOOK ==========

  function useIsMobile(breakpoint = 1000) {
    const [isMobile, setIsMobile] = useState(() => {
      if (typeof window === "undefined") return false;
      return window.innerWidth <= breakpoint;
    });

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

  // ========== HAMBURGER ICON ==========

  function HamburgerIcon({ open }) {
    const bar = {
      display: "block",
      width: 22,
      height: 2.5,
      background: "#fff",
      borderRadius: 2,
      transition: "transform 250ms ease, opacity 250ms ease",
      transformOrigin: "center",
    };
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 5, width: 22 }}>
        <span style={{
          ...bar,
          transform: open ? "translateY(7.5px) rotate(45deg)" : "none",
        }} />
        <span style={{
          ...bar,
          opacity: open ? 0 : 1,
          transform: open ? "scaleX(0)" : "none",
        }} />
        <span style={{
          ...bar,
          transform: open ? "translateY(-7.5px) rotate(-45deg)" : "none",
        }} />
      </div>
    );
  }

  // ========== MAIN COMPONENT ==========

  export default function EnhancedFloorPlan({ layoutJson = {} }) {
    const nodes = layoutJson.nodes || [];
    const edges = layoutJson.edges || [];
    const canvas = layoutJson.canvas || { width: 1200, height: 800 };

    const svgRef = useRef(null);
    const isMobile = useIsMobile(1000);
    const [drawerOpen, setDrawerOpen] = useState(false);

    // ── Zoom ──
    const ZOOM_STEP = 0.15;
    const ZOOM_MIN  = 0.4;
    const ZOOM_MAX  = 3.0;
    const [zoom, setZoom] = useState(1);
    const zoomIn    = useCallback(() => setZoom(z => Math.min(+(z + ZOOM_STEP).toFixed(2), ZOOM_MAX)), []);
    const zoomOut   = useCallback(() => setZoom(z => Math.max(+(z - ZOOM_STEP).toFixed(2), ZOOM_MIN)), []);
    const zoomReset = useCallback(() => setZoom(1), []);

    const nodeById = useMemo(() => {
      const m = new Map();
      for (const n of nodes) m.set(n.id, n);
      return m;
    }, [nodes]);

    const selectableNodes = useMemo(
      () => nodes.filter((n) => n.selectable !== false && n.type !== "decoration"),
      [nodes]
    );

    const [start, setStart] = useState(selectableNodes[0]?.id ?? "");
    const [end, setEnd] = useState(selectableNodes[1]?.id ?? "");

    const [coordMode, setCoordMode] = useState(false);
    const [pickedCoords, setPickedCoords] = useState(null);
    const [pinVisible, setPinVisible] = useState(false);

    const adj = useMemo(() => buildGraph(nodes, edges, nodeById), [nodes, edges, nodeById]);
    const path = useMemo(() => shortestPath(adj, start, end), [adj, start, end]);

    const pathEdgeSet = useMemo(() => new Set(path.edges), [path.edges]);
    const pathNodeSet = useMemo(() => new Set(path.nodes), [path.nodes]);

    const onNodeClick = useCallback(
      (id) => {
        if (coordMode) return;
        const n = nodeById.get(id);
        if (!n || n.selectable === false) return;
        if (!start) { setStart(id); return; }
        if (!end) { setEnd(id); return; }
        setStart(id);
        setEnd("");
      },
      [start, end, nodeById, coordMode]
    );

    const svgCoordsFromEvent = useCallback((e) => {
      const svg = svgRef.current;
      if (!svg) return null;
      const rect = svg.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const scaleY = canvas.height / rect.height;
      return {
        x: Math.round((e.clientX - rect.left) * scaleX),
        y: Math.round((e.clientY - rect.top) * scaleY),
      };
    }, [canvas.width, canvas.height]);

    const handleSvgClick = useCallback((e) => {
      if (!coordMode) return;
      e.stopPropagation();
      const coords = svgCoordsFromEvent(e);
      if (!coords) return;
      setPickedCoords(coords);
      setPinVisible(true);
    }, [coordMode, svgCoordsFromEvent]);

    const copyCoords = useCallback(() => {
      if (!pickedCoords) return;
      navigator.clipboard.writeText(`[${pickedCoords.x}, ${pickedCoords.y}]`).catch(() => {});
    }, [pickedCoords]);

    const pathDisplay = useMemo(() => {
      if (!start || !end) return "Pick start + end";
      if (!path.nodes.length) return "No path found";
      return "Path: " + path.nodes.map((id) => nodeById.get(id)?.label ?? id).join(" → ");
    }, [start, end, path.nodes, nodeById]);

    // Close drawer when switching to desktop
    useEffect(() => {
      if (!isMobile) setDrawerOpen(false);
    }, [isMobile]);

    // ── Shared select/button styles ──
    const selectStyle = {
      padding: "8px 12px",
      borderRadius: 8,
      border: "1px solid rgba(255,255,255,0.2)",
      background: "rgba(0,0,0,0.3)",
      color: "#fff",
      fontSize: 13,
      cursor: "pointer",
      width: "100%",
    };

    const clearBtnStyle = {
      padding: "8px 16px",
      borderRadius: 8,
      border: "none",
      background: "rgba(231,76,60,0.2)",
      color: "#e74c3c",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer",
      width: isMobile ? "100%" : "auto",
    };

    const coordBtnStyle = (active) => ({
      padding: "8px 16px",
      borderRadius: 8,
      border: `1px solid ${active ? "#f39c12" : "rgba(243,156,18,0.4)"}`,
      background: active ? "rgba(243,156,18,0.25)" : "rgba(243,156,18,0.08)",
      color: "#f39c12",
      fontSize: 13,
      fontWeight: 600,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      gap: 6,
      transition: "all 200ms",
      width: isMobile ? "100%" : "auto",
    });

    // ── Controls content (shared between desktop bar and mobile drawer) ──
    const ControlsContent = (
      <>
        {/* Start */}
        <label style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 6, alignItems: isMobile ? "flex-start" : "center", width: isMobile ? "100%" : "auto" }}>
          <span style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>Start:</span>
          <select value={start} onChange={(e) => setStart(e.target.value)} style={selectStyle}>
            <option value="">--</option>
            {selectableNodes.map((n) => <option key={n.id} value={n.id}>{n.label ?? n.id}</option>)}
          </select>
        </label>

        {/* End */}
        <label style={{ display: "flex", flexDirection: isMobile ? "column" : "row", gap: 6, alignItems: isMobile ? "flex-start" : "center", width: isMobile ? "100%" : "auto" }}>
          <span style={{ fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>End:</span>
          <select value={end} onChange={(e) => setEnd(e.target.value)} style={selectStyle}>
            <option value="">--</option>
            {selectableNodes.map((n) => <option key={n.id} value={n.id}>{n.label ?? n.id}</option>)}
          </select>
        </label>

        {/* Clear */}
        <button
          onClick={() => { setStart(""); setEnd(""); }}
          style={clearBtnStyle}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(231,76,60,0.35)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(231,76,60,0.2)"; }}
        >
          Clear
        </button>

        {/* Coord mode */}
        <button
          onClick={() => {
            setCoordMode((prev) => !prev);
            if (coordMode) { setPickedCoords(null); setPinVisible(false); }
          }}
          style={coordBtnStyle(coordMode)}
        >
          <span style={{ fontSize: 15 }}>📍</span>
          {coordMode ? "Exit Coord Mode" : "Get Location"}
        </button>

        {/* Path display — only inside drawer on mobile */}
        {isMobile && (
          <div style={{
            fontSize: 12,
            background: "rgba(78,161,255,0.1)",
            padding: "10px 12px",
            borderRadius: 8,
            border: "1px solid rgba(78,161,255,0.3)",
            width: "100%",
            lineHeight: 1.5,
          }}>
            {pathDisplay}
          </div>
        )}

        {/* Coord picked result — inside drawer on mobile */}
        {isMobile && coordMode && pickedCoords && (
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
            padding: "10px 12px",
            borderRadius: 10,
            background: "rgba(243,156,18,0.12)",
            border: "1px dashed rgba(243,156,18,0.6)",
            width: "100%",
          }}>
            <span style={{ fontSize: 12, color: "#f39c12" }}>📍 Tap on canvas to pick coordinates</span>
            <span style={{
              fontFamily: "monospace",
              background: "rgba(0,0,0,0.4)",
              padding: "4px 10px",
              borderRadius: 6,
              fontSize: 13,
              color: "#fff",
            }}>
              x: {pickedCoords.x} | y: {pickedCoords.y}
            </span>
            <button
              onClick={copyCoords}
              style={{
                padding: "6px 12px",
                borderRadius: 6,
                border: "1px solid rgba(243,156,18,0.5)",
                background: "rgba(243,156,18,0.15)",
                color: "#f39c12",
                fontSize: 12,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Copy [x, y]
            </button>
          </div>
        )}

        {/* Mobile legend */}
        {isMobile && (
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 12, width: "100%" }}>
            <p style={{ fontSize: 11, opacity: 0.5, margin: "0 0 8px 0", textTransform: "uppercase", letterSpacing: "0.5px" }}>Legend</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {[
                { color: "#2ecc71", label: "Start Location" },
                { color: "#e74c3c", label: "End Location" },
                { color: "#4ea1ff", label: "Active Path", isLine: true },
                { color: "#f39c12", label: "Coordinate Pin" },
              ].map(({ color, label, isLine }) => (
                <div key={label} style={{ display: "flex", gap: 8, alignItems: "center" }}>
                  {isLine
                    ? <div style={{ width: 24, height: 3, background: color, borderRadius: 2 }} />
                    : <div style={{ width: 12, height: 12, borderRadius: "50%", background: color, flexShrink: 0 }} />}
                  <span style={{ fontSize: 12 }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </>
    );

    return (
      <div style={{
        display: "grid",
        gap: isMobile ? 0 : 16,
        padding: isMobile ? 0 : 20,
        background: isMobile ? "#0a0a0a" : "linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)",
        borderRadius: isMobile ? 0 : 16,
        minHeight: isMobile ? "unset" : "100vh",
        fontFamily: "'Segoe UI', 'Helvetica Neue', sans-serif",
        color: "#fff",
        position: "relative",
        boxSizing: "border-box",
      }}>

        {/* ════════════════════════════════
            DESKTOP HEADER + CONTROLS
        ════════════════════════════════ */}
        {!isMobile && (
          <div>
            <h1 style={{
              margin: "0 0 16px 0",
              fontSize: 28,
              fontWeight: 700,
              letterSpacing: "-0.5px",
              background: "linear-gradient(135deg, #4ea1ff 0%, #64b5f6 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              Indoor Navigator
            </h1>

            <div style={{
              display: "flex",
              gap: 12,
              alignItems: "center",
              flexWrap: "wrap",
              padding: 16,
              background: "rgba(255,255,255,0.04)",
              borderRadius: 12,
              border: "1px solid rgba(255,255,255,0.1)",
            }}>
              {ControlsContent}

              {/* Desktop zoom controls */}
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                background: "rgba(255,255,255,0.05)",
                borderRadius: 10,
                padding: "4px 6px",
                border: "1px solid rgba(255,255,255,0.12)",
              }}>
                <button
                  onClick={zoomOut}
                  disabled={zoom <= ZOOM_MIN}
                  title="Zoom out"
                  style={{
                    width: 30, height: 30,
                    borderRadius: 7,
                    border: "none",
                    background: zoom <= ZOOM_MIN ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.1)",
                    color: zoom <= ZOOM_MIN ? "rgba(255,255,255,0.25)" : "#fff",
                    fontSize: 18,
                    fontWeight: 300,
                    cursor: zoom <= ZOOM_MIN ? "not-allowed" : "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    lineHeight: 1,
                    transition: "background 150ms",
                  }}
                >−</button>

                <button
                  onClick={zoomReset}
                  title="Reset zoom"
                  style={{
                    minWidth: 44, height: 30,
                    borderRadius: 7,
                    border: "none",
                    background: "transparent",
                    color: "rgba(255,255,255,0.7)",
                    fontSize: 11,
                    fontWeight: 600,
                    fontFamily: "monospace",
                    cursor: "pointer",
                    letterSpacing: "0.3px",
                  }}
                >{Math.round(zoom * 100)}%</button>

                <button
                  onClick={zoomIn}
                  disabled={zoom >= ZOOM_MAX}
                  title="Zoom in"
                  style={{
                    width: 30, height: 30,
                    borderRadius: 7,
                    border: "none",
                    background: zoom >= ZOOM_MAX ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.1)",
                    color: zoom >= ZOOM_MAX ? "rgba(255,255,255,0.25)" : "#fff",
                    fontSize: 18,
                    fontWeight: 300,
                    cursor: zoom >= ZOOM_MAX ? "not-allowed" : "pointer",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    lineHeight: 1,
                    transition: "background 150ms",
                  }}
                >+</button>
              </div>

              {/* Desktop path display */}
              <div style={{
                marginLeft: "auto",
                fontSize: 12,
                opacity: 0.8,
                background: "rgba(78,161,255,0.1)",
                padding: "8px 12px",
                borderRadius: 8,
                border: "1px solid rgba(78,161,255,0.3)",
              }}>
                {pathDisplay}
              </div>
            </div>

            {/* Desktop coord banner */}
            {coordMode && (
              <div style={{
                marginTop: 10,
                padding: "10px 16px",
                borderRadius: 10,
                background: "rgba(243,156,18,0.12)",
                border: "1px dashed rgba(243,156,18,0.6)",
                fontSize: 13,
                color: "#f39c12",
                display: "flex",
                alignItems: "center",
                gap: 10,
                flexWrap: "wrap",
              }}>
                <span>🖱️ Click anywhere on the canvas to get its coordinates.</span>
                {pickedCoords && (
                  <>
                    <span style={{
                      fontFamily: "monospace",
                      background: "rgba(0,0,0,0.4)",
                      padding: "4px 10px",
                      borderRadius: 6,
                      fontSize: 13,
                      color: "#fff",
                    }}>
                      x: {pickedCoords.x} &nbsp;|&nbsp; y: {pickedCoords.y}
                    </span>
                    <button
                      onClick={copyCoords}
                      style={{
                        padding: "4px 12px",
                        borderRadius: 6,
                        border: "1px solid rgba(243,156,18,0.5)",
                        background: "rgba(243,156,18,0.15)",
                        color: "#f39c12",
                        fontSize: 12,
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      Copy [x, y]
                    </button>
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {/* ════════════════════════════════
            MOBILE FLOATING HAMBURGER
        ════════════════════════════════ */}
        {isMobile && (
          <button
            onClick={() => setDrawerOpen((v) => !v)}
            style={{
              position: "fixed",
              top: 12,
              right: 12,
              zIndex: 80,
              padding: "10px 11px",
              borderRadius: 12,
              border: `1px solid ${drawerOpen ? "rgba(78,161,255,0.6)" : "rgba(255,255,255,0.18)"}`,
              background: drawerOpen
                ? "rgba(78,161,255,0.2)"
                : "rgba(15,15,15,0.85)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
              transition: "all 220ms ease",
            }}
            aria-label="Toggle navigation menu"
          >
            <HamburgerIcon open={drawerOpen} />
          </button>
        )}

        {/* ════════════════════════════════
            MOBILE FLOATING ZOOM PILL
        ════════════════════════════════ */}
        {isMobile && (
          <div style={{
            position: "fixed",
            bottom: 20,
            left: "50%",
            transform: "translateX(-50%)",
            zIndex: 80,
            display: "flex",
            alignItems: "center",
            gap: 2,
            background: "rgba(12,12,12,0.88)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            borderRadius: 50,
            border: "1px solid rgba(255,255,255,0.14)",
            boxShadow: "0 6px 28px rgba(0,0,0,0.55)",
            padding: "4px 6px",
          }}>
            {/* − button */}
            <button
              onClick={zoomOut}
              disabled={zoom <= ZOOM_MIN}
              aria-label="Zoom out"
              style={{
                width: 38, height: 38,
                borderRadius: "50%",
                border: "none",
                background: zoom <= ZOOM_MIN ? "transparent" : "rgba(255,255,255,0.1)",
                color: zoom <= ZOOM_MIN ? "rgba(255,255,255,0.22)" : "#fff",
                fontSize: 24,
                fontWeight: 300,
                cursor: zoom <= ZOOM_MIN ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                lineHeight: 1,
                transition: "background 150ms",
              }}
            >−</button>

            {/* % label — tap to reset */}
            <button
              onClick={zoomReset}
              aria-label="Reset zoom"
              style={{
                minWidth: 54, height: 38,
                borderRadius: 20,
                border: "none",
                background: "transparent",
                color: "rgba(255,255,255,0.78)",
                fontSize: 12,
                fontWeight: 700,
                fontFamily: "monospace",
                cursor: "pointer",
                letterSpacing: "0.4px",
              }}
            >{Math.round(zoom * 100)}%</button>

            {/* + button */}
            <button
              onClick={zoomIn}
              disabled={zoom >= ZOOM_MAX}
              aria-label="Zoom in"
              style={{
                width: 38, height: 38,
                borderRadius: "50%",
                border: "none",
                background: zoom >= ZOOM_MAX ? "transparent" : "rgba(255,255,255,0.1)",
                color: zoom >= ZOOM_MAX ? "rgba(255,255,255,0.22)" : "#fff",
                fontSize: 24,
                fontWeight: 300,
                cursor: zoom >= ZOOM_MAX ? "not-allowed" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center",
                lineHeight: 1,
                transition: "background 150ms",
              }}
            >+</button>
          </div>
        )}

        {/* ════════════════════════════════
            MOBILE SLIDE-DOWN DRAWER
        ════════════════════════════════ */}
        {isMobile && (
          <>
            {/* Backdrop */}
            {drawerOpen && (
              <div
                onClick={() => setDrawerOpen(false)}
                style={{
                  position: "fixed",
                  inset: 0,
                  background: "rgba(0,0,0,0.5)",
                  zIndex: 60,
                  backdropFilter: "blur(2px)",
                  WebkitBackdropFilter: "blur(2px)",
                }}
              />
            )}

            {/* Drawer panel */}
            <div style={{
              position: "fixed",
              top: 0,
              right: 0,
              width: "min(300px, 85vw)",
              height: "100%",
              background: "linear-gradient(160deg, #151515 0%, #1a1a1a 100%)",
              borderLeft: "1px solid rgba(255,255,255,0.1)",
              zIndex: 70,
              transform: drawerOpen ? "translateX(0)" : "translateX(100%)",
              transition: "transform 280ms cubic-bezier(0.4, 0, 0.2, 1)",
              display: "flex",
              flexDirection: "column",
              overflowY: "auto",
              boxShadow: drawerOpen ? "-8px 0 32px rgba(0,0,0,0.6)" : "none",
            }}>
              {/* Drawer header */}
              <div style={{
                padding: "16px 16px 12px",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexShrink: 0,
              }}>
                <span style={{ fontSize: 14, fontWeight: 700, opacity: 0.9 }}>Navigation</span>
                <button
                  onClick={() => setDrawerOpen(false)}
                  style={{
                    padding: "4px 10px",
                    borderRadius: 7,
                    border: "1px solid rgba(255,255,255,0.12)",
                    background: "rgba(255,255,255,0.05)",
                    color: "#fff",
                    fontSize: 12,
                    cursor: "pointer",
                  }}
                >
                  ✕ Close
                </button>
              </div>

              {/* Drawer body — all controls */}
              <div style={{
                display: "flex",
                flexDirection: "column",
                gap: 12,
                padding: 16,
                flex: 1,
              }}>
                {ControlsContent}
              </div>
            </div>
          </>
        )}

        {/* ════════════════════════════════
            SVG CANVAS
        ════════════════════════════════ */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          background: "rgba(255,255,255,0.02)",
          borderRadius: isMobile ? 0 : 12,
          border: isMobile ? "none" : "1px solid rgba(255,255,255,0.08)",
          padding: isMobile ? 0 : 20,
          overflow: "auto",
        }}>
          <svg
            ref={svgRef}
            width={isMobile ? `${Math.round(canvas.width * zoom)}` : Math.round(canvas.width * zoom)}
            height={Math.round(canvas.height * zoom)}
            viewBox={`0 0 ${canvas.width} ${canvas.height}`}
            preserveAspectRatio="xMidYMid meet"
            onClick={handleSvgClick}
            style={{
              background: "radial-gradient(circle at 30% 10%, #1a1a1a 0%, #111 45%, #0a0a0a 100%)",
              borderRadius: isMobile ? 0 : 12,
              border: isMobile ? "none" : "1px solid rgba(255,255,255,0.15)",
              cursor: coordMode ? "crosshair" : "default",
              display: "block",
              transition: "width 180ms ease, height 180ms ease",
              touchAction: "pan-x pan-y",
            }}
          >
            <rect x={12} y={12} width={canvas.width - 24} height={canvas.height - 24} rx={20} ry={20} fill="transparent" stroke="rgba(255,255,255,0.3)" strokeWidth={2} />

            {/* Edges */}
            {edges.map((e) => {
              const active = pathEdgeSet.has(e.id);
              const pts = normalizeEdgePoints(e, nodeById);
              if (!pts.length) return null;
              return (
                <path
                  key={e.id}
                  d={pointsToPath(pts)}
                  fill="none"
                  stroke={active ? "#4ea1ff" : "rgba(255, 255, 255, 0.07)"}
                  strokeWidth={active ? 6 : 2.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transition: "stroke 150ms, stroke-width 150ms", opacity: active ? 1 : 0.6 }}
                />
              );
            })}

            {/* Nodes */}
            {nodes.map((n) => {
              const isStart = n.id === start;
              const isEnd = n.id === end;
              const onPath = pathNodeSet.has(n.id);
              return renderShape(n, isStart, isEnd, onPath, () => onNodeClick(n.id));
            })}

            {/* Coordinate pin */}
            {coordMode && pinVisible && pickedCoords && (
              <g>
                <line x1={pickedCoords.x - 14} y1={pickedCoords.y} x2={pickedCoords.x + 14} y2={pickedCoords.y} stroke="#f39c12" strokeWidth={1.5} strokeDasharray="3 2" opacity={0.8} />
                <line x1={pickedCoords.x} y1={pickedCoords.y - 14} x2={pickedCoords.x} y2={pickedCoords.y + 14} stroke="#f39c12" strokeWidth={1.5} strokeDasharray="3 2" opacity={0.8} />
                <circle cx={pickedCoords.x} cy={pickedCoords.y} r={5} fill="#f39c12" opacity={0.95} />
                <circle cx={pickedCoords.x} cy={pickedCoords.y} r={9} fill="none" stroke="#f39c12" strokeWidth={1.5} opacity={0.5} />
                <rect x={pickedCoords.x + 12} y={pickedCoords.y - 14} width={110} height={22} rx={6} fill="rgba(0,0,0,0.75)" stroke="#f39c12" strokeWidth={1} />
                <text
                  x={pickedCoords.x + 67}
                  y={pickedCoords.y - 3}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#f39c12"
                  style={{ fontSize: 11, fontFamily: "monospace", userSelect: "none" }}
                >
                  {pickedCoords.x}, {pickedCoords.y}
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* ════════════════════════════════
            DESKTOP LEGEND
        ════════════════════════════════ */}
        {/* {!isMobile && (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: 12,
            padding: 16,
            background: "rgba(255,255,255,0.04)",
            borderRadius: 12,
            border: "1px solid rgba(255,255,255,0.1)",
            fontSize: 12,
          }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#2ecc71" }} />
              <span>Start Location</span>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#e74c3c" }} />
              <span>End Location</span>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ width: 24, height: 3, background: "#4ea1ff" }} />
              <span>Active Path</span>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#f39c12" }} />
              <span>Coordinate Pin</span>
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ opacity: 0.7 }}>Click rooms or use dropdowns to navigate</span>
            </div>
          </div>
        )} */}
      </div>
    );
  }