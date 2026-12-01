export const buildingAFirst = {
  canvas: { width: 1200, height: 750 },

  nodes: [
    // ── LEFT SIDE CLASSROOMS ─────────────────────────────────────────
    { id: "f-cr-3", label: "CLASS ROOM\nCR-3", type: "rect", selectable: true, x: 20,  y: 60,  w: 300, h: 200 },
    { id: "f-cr-4", label: "CLASS ROOM\nCR-4", type: "rect", selectable: true, x: 320, y: 60,  w: 300, h: 200 },
    { id: "f-cr-8", label: "CLASS ROOM\nCR-8", type: "rect", selectable: true, x: 20,  y: 400, w: 300, h: 250 },
    { id: "f-cr-7", label: "CLASS ROOM\nCR-7", type: "rect", selectable: true, x: 320, y: 400, w: 300, h: 250 },

    // ── STAIRCASE ────────────────────────────────────────────────────
    { id: "f-staircase", label: "STAIRCASE", type: "rect", selectable: true, x: 620, y: 60, w: 120, h: 200 },

    // ── RIGHT SIDE CLASSROOMS ────────────────────────────────────────
    { id: "f-cr-5", label: "CLASS ROOM\nCR-5", type: "rect", selectable: true, x: 760, y: 60,  w: 420, h: 200 },
    { id: "f-cr-6", label: "CLASS ROOM\nCR-6", type: "rect", selectable: true, x: 980, y: 400, w: 200, h: 250 },

    // ── PASSAGE ──────────────────────────────────────────────────────
    { id: "f-passage", label: "PASSAGE", type: "rect", selectable: true, x: 0, y: 280, w: 1200, h: 100 },
  ],

  edges: [
    { id: "f-cr3-pass",  from: "f-cr-3",      to: "f-passage" },
    { id: "f-cr4-pass",  from: "f-cr-4",      to: "f-passage" },
    { id: "f-cr5-pass",  from: "f-cr-5",      to: "f-passage" },
    { id: "f-cr6-pass",  from: "f-cr-6",      to: "f-passage" },
    { id: "f-cr7-pass",  from: "f-cr-7",      to: "f-passage" },
    { id: "f-cr8-pass",  from: "f-cr-8",      to: "f-passage" },
    { id: "f-stair-pass",from: "f-staircase", to: "f-passage" },
  ],
};

export default buildingAFirst;