export const buildingCFirst = {
  canvas: { width: 1400, height: 820 },

  nodes: [
    // ===== TOP LEFT =====
    {
      id: "F1_ROOM_CLASS_CF11",
      type: "rect",
      x: 80, y: 20, w: 290, h: 260,
      label: "Class Room\nCF-11"
    },
    {
      id: "F1_ROOM_STAFF_CF12",
      type: "rect",
      x: 370, y: 20, w: 175, h: 260,
      label: "Staff Room\nCF-12"
    },

    // ===== STAIRS =====
    {
      id: "STAIRS_F1",
      type: "rect",
      x: 545, y: 20, w: 175, h: 260,
      label: "STAIRS"
    },

    // ===== TOP RIGHT CLUSTER =====
    {
      id: "F1_ROOM_HOD_CF3",
      type: "rect",
      x: 870, y: 20, w: 130, h: 130,
      label: "HOD Cabin IT\nCF-3"
    },
    {
      id: "F1_ROOM_PANTRY_CF4",
      type: "rect",
      x: 1000, y: 20, w: 80, h: 75,
      label: "Pantry\nCF-4"
    },
    {
      id: "F1_ROOM_TOILET_CF5",
      type: "rect",
      x: 1080, y: 20, w: 55, h: 75,
      label: "Toilet\nCF-5"
    },
    {
      id: "F1_ROOM_TOILET_CF6",
      type: "rect",
      x: 1135, y: 20, w: 55, h: 75,
      label: "Toilet\nCF-6"
    },
    {
      id: "F1_ROOM_LOBBY",
      type: "rect",
      x: 1000, y: 95, w: 190, h: 55,
      label: "Lobby",
      selectable: false
    },
    {
      id: "F1_ROOM_OFFICE_CF1",
      type: "rect",
      x: 870, y: 150, w: 130, h: 130,
      label: "Department Office\nCF-1"
    },
    {
      id: "F1_ROOM_CONF_CF2",
      type: "rect",
      x: 1000, y: 150, w: 130, h: 130,
      label: "Conference\nCF-2"
    },
    {
      id: "F1_ROOM_STORE",
      type: "rect",
      x: 1130, y: 150, w: 60, h: 65,
      label: "Store Room",
      selectable: false
    },
    {
      id: "F1_ROOM_SERVER",
      type: "rect",
      x: 1130, y: 215, w: 60, h: 65,
      label: "Server Room",
      selectable: false
    },
    {
      id: "F1_ROOM_PROG_CF7",
      type: "rect",
      x: 1190, y: 20, w: 190, h: 260,
      label: "Programming Lab\nCF-7"
    },

    // ===== BOTTOM LEFT =====
    {
      id: "F1_ROOM_CLASS_CF10",
      type: "rect",
      x: 80, y: 460, w: 220, h: 340,
      label: "Class Room\nCF-10"
    },
    {
      id: "F1_ROOM_SOFT_CF9",
      type: "rect",
      x: 300, y: 460, w: 380, h: 340,
      label: "Software Laboratory\nCF-9"
    },

    // ===== BOTTOM RIGHT =====
    {
      id: "F1_ROOM_LIFT",
      type: "rect",
      x: 870, y: 530, w: 200, h: 270,
      label: "Lift",
      selectable: false
    },
    {
      id: "F1_ROOM_INTERNET_CF8",
      type: "rect",
      x: 1070, y: 460, w: 310, h: 340,
      label: "Internet Laboratory\nCF-8"
    },

    // ===== PASSAGE =====
    {
      id: "F1_PASSAGE",
      type: "rect",
      x: 0, y: 380, w: 1400, h: 80,
      label: "PASSAGE",
      selectable: false
    },

  ],

  edges: [
    // top rooms → passage
    { id: "E_F1_CF11_PASS",   from: "F1_ROOM_CLASS_CF11",   to: "F1_PASSAGE" },
    { id: "E_F1_CF12_PASS",   from: "F1_ROOM_STAFF_CF12",   to: "F1_PASSAGE" },
    { id: "E_F1_STAIRS_PASS", from: "STAIRS_F1",            to: "F1_PASSAGE" },
    { id: "E_F1_HOD_PASS",    from: "F1_ROOM_HOD_CF3",      to: "F1_PASSAGE" },
    { id: "E_F1_OFF_PASS",    from: "F1_ROOM_OFFICE_CF1",   to: "F1_PASSAGE" },
    { id: "E_F1_CONF_PASS",   from: "F1_ROOM_CONF_CF2",     to: "F1_PASSAGE" },
    { id: "E_F1_PROG_PASS",   from: "F1_ROOM_PROG_CF7",     to: "F1_PASSAGE" },
    { id: "E_F1_PANTRY_PASS", from: "F1_ROOM_PANTRY_CF4",   to: "F1_PASSAGE" },
    { id: "E_F1_TOI5_PASS",   from: "F1_ROOM_TOILET_CF5",   to: "F1_PASSAGE" },
    { id: "E_F1_TOI6_PASS",   from: "F1_ROOM_TOILET_CF6",   to: "F1_PASSAGE" },

    // bottom rooms → passage
    { id: "E_F1_CF10_PASS",   from: "F1_ROOM_CLASS_CF10",   to: "F1_PASSAGE" },
    { id: "E_F1_CF9_PASS",    from: "F1_ROOM_SOFT_CF9",     to: "F1_PASSAGE" },
    { id: "E_F1_CF8_PASS",    from: "F1_ROOM_INTERNET_CF8", to: "F1_PASSAGE" },
  ]
};