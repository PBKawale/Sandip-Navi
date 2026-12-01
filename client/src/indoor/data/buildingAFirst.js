export const buildingAFirst = {
  canvas: { width: 1200, height: 750 },

  nodes: [
    { id: "cr-3", label: "CLASS ROOM\nCR-3", type: "rect", selectable: true, x: 20, y: 60, w: 300, h: 220 },
    { id: "cr-4", label: "CLASS ROOM\nCR-4", type: "rect", selectable: true, x: 320, y: 60, w: 300, h: 220 },

    { id: "stair", label: "STAIRCASE", type: "rect", selectable: true, x: 620, y: 60, w: 120, h: 280 },

    { id: "cr-5", label: "CLASS ROOM\nCR-5", type: "rect", selectable: true, x: 760, y: 60, w: 420, h: 220 },
    { id: "cr-6", label: "CLASS ROOM\nCR-6", type: "rect", selectable: true, x: 980, y: 280, w: 200, h: 380 },

    { id: "cr-8", label: "CLASS ROOM\nCR-8", type: "rect", selectable: true, x: 20, y: 380, w: 300, h: 280 },
    { id: "cr-7", label: "CLASS ROOM\nCR-7", type: "rect", selectable: true, x: 320, y: 380, w: 300, h: 280 },

    { id: "passage", label: "PASSAGE", type: "rect", selectable: true, x: 0, y: 280, w: 1200, h: 100 },
  ],

  edges: [
    { id: "cr3-pass", from: "cr-3", to: "passage" },
    { id: "cr4-pass", from: "cr-4", to: "passage" },
    { id: "cr5-pass", from: "cr-5", to: "passage" },
    { id: "cr6-pass", from: "cr-6", to: "passage" },
    { id: "cr7-pass", from: "cr-7", to: "passage" },
    { id: "cr8-pass", from: "cr-8", to: "passage" },
    { id: "stair-pass", from: "stair", to: "passage" },
  ],
};

export default buildingAFirst;