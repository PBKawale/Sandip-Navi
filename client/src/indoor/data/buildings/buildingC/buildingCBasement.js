export const buildingCBasement = {
  canvas: { width: 1200, height: 800 },

  nodes: [
    // ===== TOP ROW =====
    {
      id: "B_ROOM_PROJECT",
      type: "rect",
      x: 40, y: 60, w: 260, h: 200,
      label: "Project Lab\nCL-05"
    },
    {
      id: "B_ROOM_NETWORK",
      type: "rect",
      x: 320, y: 60, w: 260, h: 200,
      label: "Network Lab\nCL-06"
    },
    {
      id: "B_ROOM_RESEARCH",
      type: "rect",
      x: 600, y: 60, w: 200, h: 200,
      label: "Research Lab\nCL-07"
    },

    // ===== RIGHT SMALL =====
    {
      id: "B_ROOM_CL08",
      type: "rect",
      x: 980, y: 240, w: 180, h: 100,
      label: "CL-08"
    },
    {
      id: "B_ROOM_CL09",
      type: "rect",
      x: 980, y: 350, w: 180, h: 100,
      label: "CL-09"
    },

    // ===== BOTTOM ROW =====
    {
      id: "B_ROOM_HARDWARE",
      type: "rect",
      x: 40, y: 500, w: 260, h: 200,
      label: "Hardware Lab\nCL-04"
    },
    {
      id: "B_ROOM_DESIGN",
      type: "rect",
      x: 320, y: 500, w: 260, h: 200,
      label: "Computer Design Lab\nCL-03"
    },
    {
      id: "B_ROOM_GRAPHICS",
      type: "rect",
      x: 600, y: 500, w: 260, h: 200,
      label: "Computer Graphics Lab\nCL-02"
    },
    {
      id: "B_ROOM_PROGRAMMING",
      type: "rect",
      x: 880, y: 500, w: 260, h: 200,
      label: "Programming Lab\nCL-01"
    },

    // ===== PASSAGE =====
    {
      id: "B_PASSAGE",
      type: "rect",
      x: 30, y: 320, w: 940, h: 80,
      label: "PASSAGE",
      selectable: false
    },
    {
      id: "ENTRY_C",
      type: "circle",
      cx: 90, cy: 360, r: 16,
      label: "ENTRY"
    },

    // ===== STAIRS =====
    {
      id: "STAIRS_B",
      type: "rect",
      x: 806, y: 120, w: 120, h: 200,
      label: "STAIRS"
    }
  ],

  edges: [
  { id: "E_ENTRY_C_PASS",       from: "ENTRY_C",           to: "B_PASSAGE" },

  // top rooms → passage
  { id: "E_B_PROJECT_PASS",     from: "B_ROOM_PROJECT",     to: "B_PASSAGE" },
  { id: "E_B_NETWORK_PASS",     from: "B_ROOM_NETWORK",     to: "B_PASSAGE" },
  { id: "E_B_RESEARCH_PASS",    from: "B_ROOM_RESEARCH",    to: "B_PASSAGE" },

  // bottom rooms → passage
  { id: "E_B_HARDWARE_PASS",    from: "B_ROOM_HARDWARE",    to: "B_PASSAGE" },
  { id: "E_B_DESIGN_PASS",      from: "B_ROOM_DESIGN",      to: "B_PASSAGE" },
  { id: "E_B_GRAPHICS_PASS",    from: "B_ROOM_GRAPHICS",    to: "B_PASSAGE" },
  { id: "E_B_PROGRAMMING_PASS", from: "B_ROOM_PROGRAMMING", to: "B_PASSAGE" },

  // right rooms → passage
  { id: "E_B_PASS_CL08",        from: "B_PASSAGE",          to: "B_ROOM_CL08" },
  { id: "E_B_PASS_CL09",        from: "B_PASSAGE",          to: "B_ROOM_CL09" },

  // passage → stairs
  { id: "E_B_PASS_STAIRS",      from: "B_PASSAGE",          to: "STAIRS_B" },
]
};
