export const buildingDFirst = {
  canvas: { width: 1400, height: 820 },

  nodes: [
    // ===== TOP LEFT (Class Room + PG Tutorial) =====
    {
      id: "DF_ROOM_CLASS_EF11",
      type: "rect",
      x: 20, y: 20, w: 320, h: 340,
      label: "Class Room\nEF-11"
    },
    {
      id: "DF_ROOM_PGTUT_EF12",
      type: "rect",
      x: 340, y: 20, w: 320, h: 340,
      label: "PG Tutorial Room\nEF-12"
    },

    // ===== STAIRS =====
    {
      id: "STAIRS_DF",
      type: "rect",
      x: 660, y: 20, w: 180, h: 340,
      label: "STAIRS"
    },

    // ===== TOP RIGHT CLUSTER =====
    {
      id: "DF_ROOM_HOD_EF3",
      type: "rect",
      x: 980, y: 20, w: 120, h: 170,
      label: "HOD Cabin MBA\nEF-3"
    },
    {
      id: "DF_ROOM_PANTRY_EF4",
      type: "rect",
      x: 1100, y: 20, w: 80, h: 90,
      label: "Pantry\nEF-4"
    },
    {
      id: "DF_ROOM_TOILET_EF5",
      type: "rect",
      x: 1180, y: 20, w: 65, h: 90,
      label: "Toilet\nEF-5"
    },
    {
      id: "DF_ROOM_TOILET_EF6",
      type: "rect",
      x: 1245, y: 20, w: 65, h: 90,
      label: "Toilet\nEF-6"
    },
    {
      id: "DF_ROOM_LOBBY",
      type: "rect",
      x: 1100, y: 110, w: 210, h: 80,
      label: "Lobby",
      selectable: false
    },
    {
      id: "DF_ROOM_WAITING_EF1",
      type: "rect",
      x: 980, y: 190, w: 120, h: 170,
      label: "Waiting\nEF-1"
    },
    {
      id: "DF_ROOM_OFFICE_EF2",
      type: "rect",
      x: 1100, y: 190, w: 210, h: 170,
      label: "Department Office\nEF-2"
    },
    {
      id: "DF_ROOM_STAFF_EF7",
      type: "rect",
      x: 1310, y: 20, w: 70, h: 340,
      label: "Staff Room\nEF-7"
    },

    // ===== BOTTOM LEFT (Class Room + MBA Computer Centre) =====
    {
      id: "DF_ROOM_CLASS_EF10",
      type: "rect",
      x: 20, y: 460, w: 290, h: 340,
      label: "Class Room\nEF-10"
    },
    {
      id: "DF_ROOM_MBA_EF13",
      type: "rect",
      x: 310, y: 460, w: 400, h: 340,
      label: "MBA\nComputer Centre\nEF-13"
    },

    // ===== BOTTOM RIGHT (UG Tutorial + Computer Centre) =====
    {
      id: "DF_ROOM_UGTUT_EF8",
      type: "rect",
      x: 1040, y: 460, w: 170, h: 340,
      label: "UG Tutorial Room\nEF-8"
    },
    {
      id: "DF_ROOM_COMP_EF9",
      type: "rect",
      x: 1210, y: 460, w: 170, h: 340,
      label: "Computer Centre\n(Lang Lab)\nEF-9"
    },

    // ===== PASSAGE =====
    {
      id: "DF_PASSAGE",
      type: "rect",
      x: 0, y: 380, w: 1400, h: 80,
      label: "PASSAGE",
      selectable: false
    },

    // ===== JUNCTION =====
    {
      id: "DF_JUNC",
      type: "circle",
      cx: 700, cy: 420, r: 8,
      label: ""
    }
  ],

  edges: [
    // backbone
    { id: "E_DF_L_C", from: "DF_ROOM_CLASS_EF11", to: "DF_JUNC" },
    { id: "E_DF_C_R", from: "DF_JUNC", to: "DF_ROOM_STAFF_EF7" },

    // top row neighbours
    { id: "E_DF_EF11_EF12",   from: "DF_ROOM_CLASS_EF11", to: "DF_ROOM_PGTUT_EF12" },
    { id: "E_DF_EF12_STAIRS", from: "DF_ROOM_PGTUT_EF12", to: "STAIRS_DF" },

    // top to passage
    { id: "E_DF_EF11_PASS",   from: "DF_ROOM_CLASS_EF11", to: "DF_PASSAGE" },
    { id: "E_DF_EF12_PASS",   from: "DF_ROOM_PGTUT_EF12", to: "DF_PASSAGE" },
    { id: "E_DF_STAIRS_PASS", from: "STAIRS_DF",          to: "DF_PASSAGE" },
    { id: "E_DF_EF3_PASS",    from: "DF_ROOM_HOD_EF3",    to: "DF_PASSAGE" },
    { id: "E_DF_EF1_PASS",    from: "DF_ROOM_WAITING_EF1",to: "DF_PASSAGE" },
    { id: "E_DF_EF2_PASS",    from: "DF_ROOM_OFFICE_EF2", to: "DF_PASSAGE" },
    { id: "E_DF_EF7_PASS",    from: "DF_ROOM_STAFF_EF7",  to: "DF_PASSAGE" },

    // admin cluster
    { id: "E_DF_EF3_LOBBY",    from: "DF_ROOM_HOD_EF3",     to: "DF_ROOM_LOBBY" },
    { id: "E_DF_LOBBY_EF4",    from: "DF_ROOM_LOBBY",       to: "DF_ROOM_PANTRY_EF4" },
    { id: "E_DF_LOBBY_EF5",    from: "DF_ROOM_LOBBY",       to: "DF_ROOM_TOILET_EF5" },
    { id: "E_DF_LOBBY_EF6",    from: "DF_ROOM_LOBBY",       to: "DF_ROOM_TOILET_EF6" },
    { id: "E_DF_EF3_EF1",      from: "DF_ROOM_HOD_EF3",     to: "DF_ROOM_WAITING_EF1" },
    { id: "E_DF_EF1_EF2",      from: "DF_ROOM_WAITING_EF1", to: "DF_ROOM_OFFICE_EF2" },
    { id: "E_DF_EF2_EF7",      from: "DF_ROOM_OFFICE_EF2",  to: "DF_ROOM_STAFF_EF7" },

    // bottom to passage
    { id: "E_DF_EF10_PASS", from: "DF_ROOM_CLASS_EF10", to: "DF_PASSAGE" },
    { id: "E_DF_EF13_PASS", from: "DF_ROOM_MBA_EF13",   to: "DF_PASSAGE" },
    { id: "E_DF_EF8_PASS",  from: "DF_ROOM_UGTUT_EF8",  to: "DF_PASSAGE" },
    { id: "E_DF_EF9_PASS",  from: "DF_ROOM_COMP_EF9",   to: "DF_PASSAGE" },

    // bottom neighbours
    { id: "E_DF_EF10_EF13", from: "DF_ROOM_CLASS_EF10", to: "DF_ROOM_MBA_EF13" },
    { id: "E_DF_EF8_EF9",   from: "DF_ROOM_UGTUT_EF8",  to: "DF_ROOM_COMP_EF9" }
  ]
};
