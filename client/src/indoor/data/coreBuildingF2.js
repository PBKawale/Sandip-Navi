const coreBuildingF2 = {
  canvas: {
    width: 1200,
    height: 700,
  },

  nodes: [
    // ───────────── TOP ROW ─────────────
    {
      id: "drawing-hall",
      label: "DRAWING HALL\nCRF-6A",
      type: "rect",
      selectable: true,
      x: 60,
      y: 40,
      w: 260,
      h: 220,
    },
    {
      id: "ug-tutorial-1",
      label: "UG TUTORIAL ROOM\nCRF-5",
      type: "rect",
      selectable: true,
      x: 320,
      y: 40,
      w: 180,
      h: 220,
    },
    {
      id: "ug-tutorial-2",
      label: "UG TUTORIAL ROOM\nCRF-5",
      type: "rect",
      selectable: true,
      x: 500,
      y: 40,
      w: 180,
      h: 220,
    },
    {
      id: "exam-office",
      label: "CONTROLLER OF\nEXAMINATION OFFICE\nCRF-2",
      type: "rect",
      selectable: true,
      x: 680,
      y: 40,
      w: 220,
      h: 450,
    },
    {
      id: "physics-lab",
      label: "ENGINEERING\nPHYSICS LAB\nCRF-1",
      type: "rect",
      selectable: true,
      x: 900,
      y: 40,
      w: 240,
      h: 600,
    },

    // ───────────── MIDDLE SECTION ─────────────
    {
      id: "mechanics-lab",
      label: "ENGINEERING\nMECHANICS LAB\nCRF-6B",
      type: "rect",
      selectable: true,
      x: 60,
      y: 260,
      w: 260,
      h: 230,
    },
    {
      id: "assessment-centre",
      label: "CENTRAL ASSESSMENT\nCENTRE\nCRF-3",
      type: "rect",
      selectable: true,
      x: 320,
      y: 260,
      w: 360,
      h: 230,
    },

    // ───────────── PASSAGE ─────────────
    {
      id: "passage",
      label: "PASSAGE",
      type: "rect",
      selectable: true,
      x: 60,
      y: 490,
      w: 840,
      h: 100,
    },

    // ───────────── STAIRCASE ─────────────
    {
      id: "staircase",
      label: "STAIRCASE",
      type: "rect",
      selectable: true,
      x: 420,
      y: 600,
      w: 140,
      h: 90,
    },
  ],

  edges: [
    // Top → mid connectivity
    { id: "e1", from: "drawing-hall", to: "mechanics-lab" },
    { id: "e2", from: "ug-tutorial-1", to: "assessment-centre" },
    { id: "e3", from: "ug-tutorial-2", to: "assessment-centre" },

    // Mid → passage
    { id: "e4", from: "mechanics-lab", to: "passage" },
    { id: "e5", from: "assessment-centre", to: "passage" },

    // Right side vertical flow
    { id: "e6", from: "exam-office", to: "passage" },
    { id: "e7", from: "physics-lab", to: "passage" },

    // Staircase
    { id: "e8", from: "staircase", to: "passage" },

    // Horizontal logical flow (important for pathfinding continuity)
    { id: "e9", from: "drawing-hall", to: "ug-tutorial-1" },
    { id: "e10", from: "ug-tutorial-1", to: "ug-tutorial-2" },
    { id: "e11", from: "ug-tutorial-2", to: "exam-office" },
    { id: "e12", from: "mechanics-lab", to: "assessment-centre" },
  ],
};

export default coreBuildingF2;
export { coreBuildingF2 };