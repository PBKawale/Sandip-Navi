const coreBuildingF1 = {
  canvas: {
    width: 1200,
    height: 700,
  },

  nodes: [
    // ───────────── TOP ROW ─────────────
    {
      id: "multimedia-lab",
      label: "MULTIMEDIA LAB\nCRG-5",
      type: "rect",
      selectable: true,
      x: 80,
      y: 40,
      w: 180,
      h: 200,
    },
    {
      id: "seminar-hall",
      label: "PG\nMBA SEMINAR HALL\nCRG-3",
      type: "rect",
      selectable: true,
      x: 260,
      y: 40,
      w: 300,
      h: 200,
    },
    {
      id: "chemistry-lab",
      label: "ENGINEERING\nCHEMISTRY LAB\nCRG-2",
      type: "rect",
      selectable: true,
      x: 560,
      y: 40,
      w: 300,
      h: 200,
    },
    {
      id: "machine-lab",
      label: "MACHINE LAB\nCRG-1B",
      type: "rect",
      selectable: true,
      x: 860,
      y: 40,
      w: 200,
      h: 200,
    },

    // ───────────── MIDDLE PASSAGE ─────────────
    {
      id: "passage",
      label: "PASSAGE",
      type: "rect",
      selectable: true,
      x: 260,
      y: 240,
      w: 800,
      h: 100,
    },

    // ───────────── RIGHT LOWER ─────────────
    {
      id: "basic-electrical",
      label: "BASIC\nELECTRICAL LAB\nCRG-1A",
      type: "rect",
      selectable: true,
      x: 860,
      y: 240,
      w: 200,
      h: 200,
    },

    // ───────────── LEFT LOWER ─────────────
    {
      id: "computer-lab",
      label: "COMPUTER LAB\nCRG-4",
      type: "rect",
      selectable: true,
      x: 80,
      y: 240,
      w: 180,
      h: 200,
    },

    {
      id: "ele-panel",
      label: "ELE PANEL",
      type: "rect",
      selectable: false,
      x: 10,
      y: 260,
      w: 70,
      h: 120,
    },

    // ───────────── STAIRCASE ─────────────
    {
      id: "staircase",
      label: "STAIRCASE",
      type: "rect",
      selectable: true,
      x: 420,
      y: 360,
      w: 120,
      h: 180,
    },
  ],

  edges: [
    // Top labs connected to passage
    { id: "e1", from: "multimedia-lab", to: "passage" },
    { id: "e2", from: "seminar-hall", to: "passage" },
    { id: "e3", from: "chemistry-lab", to: "passage" },
    { id: "e4", from: "machine-lab", to: "passage" },

    // Lower labs
    { id: "e5", from: "computer-lab", to: "passage" },
    { id: "e6", from: "basic-electrical", to: "passage" },

    // Staircase connection
    { id: "e7", from: "staircase", to: "passage" },

    // Horizontal navigation inside passage
    { id: "e8", from: "computer-lab", to: "multimedia-lab" },
    { id: "e9", from: "machine-lab", to: "basic-electrical" },
  ],
};

export default coreBuildingF1;
export { coreBuildingF1 };