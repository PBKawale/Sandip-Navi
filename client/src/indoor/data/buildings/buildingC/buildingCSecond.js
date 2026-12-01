export const buildingCSecond = {
  canvas: { width: 1400, height: 820 },

  nodes: [
    // ===== TOP LEFT =====
    {
      id: "F2_ROOM_CLASS_CS6",
      type: "rect",
      x: 20, y: 20, w: 320, h: 260,
      label: "Class Room\nCS-6"
    },
    {
      id: "F2_ROOM_PGSEM_CS7",
      type: "rect",
      x: 340, y: 20, w: 200, h: 260,
      label: "PG Seminar Hall\nCS-7"
    },

    // ===== STAIRS =====
    {
      id: "STAIRS_F2",
      type: "rect",
      x: 540, y: 20, w: 200, h: 260,
      label: "STAIRS"
    },

    // ===== TOP RIGHT =====
    {
      id: "F2_ROOM_CLASS_CS1",
      type: "rect",
      x: 870, y: 80, w: 270, h: 200,
      label: "Class Room\nCS-1"
    },
    {
      id: "F2_ROOM_PROJ_CS2",
      type: "rect",
      x: 1140, y: 80, w: 240, h: 200,
      label: "Project Lab\nCS-2"
    },

    // ===== BOTTOM LEFT =====
    {
      id: "F2_ROOM_PGCLASS_CS5",
      type: "rect",
      x: 20, y: 460, w: 175, h: 340,
      label: "PG Class Room\nCS-5"
    },
    {
      id: "F2_ROOM_DRAW_CS4",
      type: "rect",
      x: 195, y: 460, w: 485, h: 340,
      label: "Drawing Hall\nCS-4"
    },

    // ===== BOTTOM RIGHT =====
    
    {
      id: "F2_ROOM_OS_CS3",
      type: "rect",
      x: 1140, y: 460, w: 240, h: 340,
      label: "Operating System Lab\nCS-3"
    },

    // ===== PASSAGE =====
    {
      id: "F2_PASSAGE",
      type: "rect",
      x: 10, y: 360, w: 1370, h: 80,
      label: "PASSAGE",
      selectable: false
    },

  ],

  edges: [
    // top rooms → passage
    { id: "E_F2_CS6_PASS",    from: "F2_ROOM_CLASS_CS6",   to: "F2_PASSAGE" },
    { id: "E_F2_CS7_PASS",    from: "F2_ROOM_PGSEM_CS7",   to: "F2_PASSAGE" },
    { id: "E_F2_STAIRS_PASS", from: "STAIRS_F2",           to: "F2_PASSAGE" },
    { id: "E_F2_CS1_PASS",    from: "F2_ROOM_CLASS_CS1",   to: "F2_PASSAGE" },
    { id: "E_F2_CS2_PASS",    from: "F2_ROOM_PROJ_CS2",    to: "F2_PASSAGE" },

    // bottom rooms → passage
    { id: "E_F2_CS5_PASS",    from: "F2_ROOM_PGCLASS_CS5", to: "F2_PASSAGE" },
    { id: "E_F2_CS4_PASS",    from: "F2_ROOM_DRAW_CS4",    to: "F2_PASSAGE" },
    { id: "E_F2_CS3_PASS",    from: "F2_ROOM_OS_CS3",      to: "F2_PASSAGE" },
  ]
};