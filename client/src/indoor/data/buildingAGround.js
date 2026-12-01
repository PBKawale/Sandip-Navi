const buildingAGround = {

  canvas: {
    width: 1200,
    height: 750,
  },

  nodes: [

    // ───────────── LEFT SIDE CLASSROOMS ─────────────
    {
      id: "cr-1",
      label: "CLASS ROOM\nCR-1",
      type: "rect",
      selectable: true,
      x: 20, y: 80, w: 300, h: 220,
    },
    {
      id: "cr-2",
      label: "CLASS ROOM\nCR-2",
      type: "rect",
      selectable: true,
      x: 320, y: 80, w: 300, h: 220,
    },

    {
      id: "cr-9",
      label: "CLASS ROOM\nCR-9",
      type: "rect",
      selectable: true,
      x: 20, y: 400, w: 300, h: 260,
    },
    {
      id: "cr-10",
      label: "CLASS ROOM\nCR-10",
      type: "rect",
      selectable: true,
      x: 320, y: 400, w: 300, h: 260,
    },

    // ───────────── STAIRCASE ─────────────
    {
      id: "staircase",
      label: "STAIRCASE",
      type: "rect",
      selectable: true,
      x: 620,
      y: 80,
      w: 120,
      h: 300,
    },

    // ───────────── CENTRAL PASSAGE ─────────────
    {
      id: "passage",
      label: "PASSAGE",
      type: "rect",
      selectable: true,
      x: 0,
      y: 300,
      w: 1200,
      h: 100,
    },

    // ───────────── RIGHT SIDE ─────────────
    {
      id: "exam-control",
      label: "EXAM\nCONTROL ROOM\nAG-2",
      type: "rect",
      selectable: true,
      x: 740,
      y: 220,
      w: 220,
      h: 140,
    },

    {
      id: "toilet-1",
      label: "TOILET\nAG-3",
      type: "rect",
      selectable: true,
      x: 740,
      y: 80,
      w: 100,
      h: 120,
    },

    {
      id: "toilet-2",
      label: "TOILET\nAG-4",
      type: "rect",
      selectable: true,
      x: 840,
      y: 80,
      w: 100,
      h: 120,
    },

    {
      id: "staff-room",
      label: "STAFF ROOM\nFE\nAG-1",
      type: "rect",
      selectable: true,
      x: 960,
      y: 80,
      w: 220,
      h: 300,
    },

    {
      id: "ug-tutorial",
      label: "UG TUTORIAL\nROOM\nAG-5",
      type: "rect",
      selectable: true,
      x: 960,
      y: 380,
      w: 220,
      h: 160,
    },

    {
      id: "dept-office",
      label: "DEPARTMENT\nOFFICE\nAG-6A",
      type: "rect",
      selectable: true,
      x: 960,
      y: 540,
      w: 110,
      h: 120,
    },

    {
      id: "hod",
      label: "HOD\nESH\nAG-6",
      type: "rect",
      selectable: true,
      x: 1070,
      y: 540,
      w: 110,
      h: 120,
    },

  ],

  // ───────────── EDGES ─────────────
  edges: [

    // LEFT ROOMS → PASSAGE
    { id: "cr1-pass", from: "cr-1", to: "passage" },
    { id: "cr2-pass", from: "cr-2", to: "passage" },
    { id: "cr9-pass", from: "cr-9", to: "passage" },
    { id: "cr10-pass", from: "cr-10", to: "passage" },

    // STAIR → PASSAGE
    { id: "stair-pass", from: "staircase", to: "passage" },

    // RIGHT SIDE CONNECTIONS
    { id: "exam-pass", from: "exam-control", to: "passage" },
    { id: "staff-pass", from: "staff-room", to: "passage" },
    { id: "ug-pass", from: "ug-tutorial", to: "passage" },

    // INTERNAL RIGHT CONNECTIONS
    { id: "exam-toilet1", from: "exam-control", to: "toilet-1" },
    { id: "toilet1-toilet2", from: "toilet-1", to: "toilet-2" },

    // LOWER RIGHT
    { id: "ug-dept", from: "ug-tutorial", to: "dept-office" },
    { id: "dept-hod", from: "dept-office", to: "hod" },

  ],

};

export default buildingAGround;
export { buildingAGround };