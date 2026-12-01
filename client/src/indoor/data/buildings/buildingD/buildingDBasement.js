export const buildingDBasement = {
  canvas: { width: 1400, height: 820 },

  nodes: [
    // ===== TOP ROW (Theory of Machines Labs) =====
    {
      id: "DGS_ROOM_TOM_DG2",
      type: "rect",
      x: 280, y: 60, w: 470, h: 290,
      label: "Theory of\nMachines Lab\nDG-2"
    },
    {
      id: "DGS_ROOM_TOM_DG1",
      type: "rect",
      x: 750, y: 60, w: 470, h: 290,
      label: "Theory of\nMachines Lab\nDG-1"
    },

    // ===== LEFT (Theory of Machines Lab DG-3) =====
    {
      id: "DGS_ROOM_TOM_DG3",
      type: "rect",
      x: 280, y: 470, w: 200, h: 270,
      label: "Theory of\nMachines Lab\nDG-3"
    },

    // ===== RIGHT SMALL ROOMS =====
    {
      id: "DGS_ROOM_DG5",
      type: "rect",
      x: 1010, y: 350, w: 210, h: 65,
      label: "DG-5"
    },
    {
      id: "DGS_ROOM_DG6",
      type: "rect",
      x: 1010, y: 415, w: 210, h: 65,
      label: "DG-6"
    },

    // ===== CENTER (Theory of Machines Lab DG-4) =====
    {
      id: "DGS_ROOM_TOM_DG4",
      type: "rect",
      x: 480, y: 470, w: 380, h: 270,
      label: "Theory of\nMachines Lab\nDG-4"
    },

    // ===== STAIRS =====
    {
      id: "STAIRS_DGS",
      type: "rect",
      x: 860, y: 480, w: 150, h: 250,
      label: "STAIRS"
    },

    // ===== PASSAGE =====
    {
      id: "DGS_PASSAGE",
      type: "rect",
      x: 0, y: 380, w: 1400, h: 80,
      label: "PASSAGE",
      selectable: false
    },
    {
      id: "ENTRY_D",
      type: "circle",
      cx: 110, cy: 420, r: 16,
      label: "ENTRY"
    },

    // ===== JUNCTION =====
    {
      id: "DGS_JUNC",
      type: "circle",
      cx: 700, cy: 420, r: 8,
      label: ""
    }
  ],

  edges: [
    { id: "E_ENTRY_D_PASS", from: "ENTRY_D", to: "DGS_PASSAGE" },

    // backbone
    { id: "E_DGS_L_C", from: "DGS_ROOM_TOM_DG2", to: "DGS_JUNC" },
    { id: "E_DGS_C_R", from: "DGS_JUNC", to: "DGS_ROOM_TOM_DG1" },

    // top row
    { id: "E_DGS_DG2_DG1", from: "DGS_ROOM_TOM_DG2", to: "DGS_ROOM_TOM_DG1" },

    // top to passage
    { id: "E_DGS_DG2_PASS", from: "DGS_ROOM_TOM_DG2", to: "DGS_PASSAGE" },
    { id: "E_DGS_DG1_PASS", from: "DGS_ROOM_TOM_DG1", to: "DGS_PASSAGE" },

    // right small rooms
    { id: "E_DGS_DG5_PASS", from: "DGS_ROOM_DG5", to: "DGS_PASSAGE" },
    { id: "E_DGS_DG5_DG6",  from: "DGS_ROOM_DG5", to: "DGS_ROOM_DG6" },

    // bottom to passage
    { id: "E_DGS_DG3_PASS", from: "DGS_ROOM_TOM_DG3", to: "DGS_PASSAGE" },
    { id: "E_DGS_DG4_PASS", from: "DGS_ROOM_TOM_DG4", to: "DGS_PASSAGE" },

    // bottom-row neighbours
    { id: "E_DGS_DG3_DG4",     from: "DGS_ROOM_TOM_DG3", to: "DGS_ROOM_TOM_DG4" },
    { id: "E_DGS_DG4_STAIRS",  from: "DGS_ROOM_TOM_DG4", to: "STAIRS_DGS" },
    { id: "E_DGS_STAIRS_PASS", from: "STAIRS_DGS",       to: "DGS_PASSAGE" }
  ]
};
