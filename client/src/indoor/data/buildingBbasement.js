export const buildinBbasement = {
  canvas: { width: 1200, height: 750 },

  nodes: [
    { id: "bl-03", label: "STRENGTH OF\nMATERIAL LAB\nBL-03", type: "rect", selectable: true, x: 20, y: 60, w: 350, h: 200 },
    { id: "bl-04", label: "CONCRETE\nTECH LAB\nBL-04", type: "rect", selectable: true, x: 370, y: 60, w: 350, h: 200 },
    { id: "bl-05", label: "ENVIRONMENTAL\nENG LAB\nBL-05", type: "rect", selectable: true, x: 720, y: 60, w: 400, h: 200 },

    { id: "bl-02", label: "GEOTECH LAB\nBL-02", type: "rect", selectable: true, x: 20, y: 400, w: 350, h: 260 },
    { id: "bl-01", label: "FLUID MECH\nLAB\nBL-01", type: "rect", selectable: true, x: 370, y: 400, w: 350, h: 260 },

    { id: "stair", label: "STAIRCASE", type: "rect", selectable: true, x: 720, y: 350, w: 180, h: 300 },

    { id: "bl-06", label: "BL-06", type: "rect", selectable: true, x: 1000, y: 260, w: 180, h: 100 },
    { id: "bl-07", label: "BL-07", type: "rect", selectable: true, x: 1000, y: 360, w: 180, h: 100 },

    { id: "passage", label: "PASSAGE", type: "rect", selectable: true, x: 0, y: 260, w: 1200, h: 120 },
  ],

  edges: [
    { id: "bl03-pass", from: "bl-03", to: "passage" },
    { id: "bl04-pass", from: "bl-04", to: "passage" },
    { id: "bl05-pass", from: "bl-05", to: "passage" },
    { id: "bl02-pass", from: "bl-02", to: "passage" },
    { id: "bl01-pass", from: "bl-01", to: "passage" },
    { id: "stair-pass", from: "stair", to: "passage" },
    { id: "bl06-pass", from: "bl-06", to: "passage" },
    { id: "bl07-pass", from: "bl-07", to: "passage" },
  ],
};

export default buildinBbasement;