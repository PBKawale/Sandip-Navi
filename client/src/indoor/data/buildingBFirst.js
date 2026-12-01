export const buildingBFirst = {
  canvas: { width: 1200, height: 750 },

  nodes: [
    { id: "bf-3", label: "UG SSDC LAB\nBF-3", type: "rect", selectable: true, x: 20, y: 60, w: 250, h: 250 },
    { id: "bf-4", label: "COMM LAB\nBF-4", type: "rect", selectable: true, x: 270, y: 60, w: 250, h: 250 },
    { id: "bf-5", label: "UG TUTORIAL\nBF-5", type: "rect", selectable: true, x: 520, y: 60, w: 200, h: 250 },

    { id: "bf-6", label: "DIGITAL ELECTRONICS\nVLSI LAB\nBF-6", type: "rect", selectable: true, x: 900, y: 60, w: 280, h: 250 },

    { id: "bf-2", label: "UG MEASUREMENT\nBF-2", type: "rect", selectable: true, x: 20, y: 400, w: 250, h: 260 },
    { id: "bf-1", label: "UG MICROPROCESSOR\nBF-1", type: "rect", selectable: true, x: 270, y: 400, w: 250, h: 260 },

    { id: "bf-8", label: "LANGUAGE LAB\nBF-8", type: "rect", selectable: true, x: 740, y: 400, w: 220, h: 260 },
    { id: "bf-7", label: "CLASS ROOM\nBF-7", type: "rect", selectable: true, x: 960, y: 400, w: 220, h: 260 },

    { id: "stair", label: "STAIRCASE", type: "rect", selectable: true, x: 520, y: 380, w: 200, h: 300 },

    { id: "passage", label: "PASSAGE", type: "rect", selectable: true, x: 0, y: 300, w: 1200, h: 100 },
  ],

  edges: [
    { id: "bf3-pass", from: "bf-3", to: "passage" },
    { id: "bf4-pass", from: "bf-4", to: "passage" },
    { id: "bf5-pass", from: "bf-5", to: "passage" },
    { id: "bf6-pass", from: "bf-6", to: "passage" },
    { id: "bf2-pass", from: "bf-2", to: "passage" },
    { id: "bf1-pass", from: "bf-1", to: "passage" },
    { id: "bf7-pass", from: "bf-7", to: "passage" },
    { id: "bf8-pass", from: "bf-8", to: "passage" },
    { id: "stair-pass", from: "stair", to: "passage" },
  ],
};

export default buildingBFirst;