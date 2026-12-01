export const buildingDSecond = {
  canvas: { width: 1400, height: 820 },

  nodes: [
    // ===== TOP ROW (Labs) =====
    {
      id: "DS_ROOM_CONTROL_DS4",
      type: "rect",
      x: 20, y: 20, w: 175, h: 260,
      label: "Control System\nLab\nDS-4"
    },
    {
      id: "DS_ROOM_GEO_DS5",
      type: "rect",
      x: 195, y: 20, w: 175, h: 260,
      label: "UG/\nEngineering\nGeology Lab\nDS-5"
    },
    {
      id: "DS_ROOM_SURVEY_DS6",
      type: "rect",
      x: 370, y: 20, w: 145, h: 260,
      label: "Surveying Lab\nDS-6"
    },
    {
      id: "DS_ROOM_TRANS_DS7",
      type: "rect",
      x: 515, y: 20, w: 175, h: 260,
      label: "Transportation\nEngineering\nLab\nDS-7"
    },
    {
      id: "DS_ROOM_ELEC",
      type: "rect",
      x: 590, y: 20, w: 60, h: 90,
      label: "Electrical Room",
      selectable: false
    },

    // ===== STAIRS (TOP) =====
    {
      id: "STAIRS_DS",
      type: "rect",
      x: 760, y: 20, w: 200, h: 260,
      label: "STAIRS"
    },

    // ===== TOP RIGHT (Class Room) =====
    {
      id: "DS_ROOM_CLASS_DS8",
      type: "rect",
      x: 1080, y: 20, w: 300, h: 260,
      label: "Class Room\nDS-8"
    },

    // ===== BOTTOM LEFT =====
    {
      id: "DS_ROOM_CLASS_DS3",
      type: "rect",
      x: 20, y: 460, w: 175, h: 340,
      label: "Class Room\nDS-3"
    },
    {
      id: "DS_ROOM_CLASS_DS2",
      type: "rect",
      x: 195, y: 460, w: 175, h: 340,
      label: "Class Room\nDS-2"
    },
    {
      id: "DS_ROOM_COMP_DS1",
      type: "rect",
      x: 370, y: 460, w: 220, h: 340,
      label: "Computer Lab\nDS-1"
    },

    // ===== BOTTOM CENTER STAIRS =====
    {
      id: "STAIRS_DS_BOT",
      type: "rect",
      x: 590, y: 460, w: 200, h: 340,
      label: "STAIRS",
      selectable: false
    },

    // ===== BOTTOM RIGHT ADMIN CLUSTER =====
    {
      id: "DS_ROOM_WAITING_DS11",
      type: "rect",
      x: 850, y: 460, w: 130, h: 130,
      label: "Waiting\nDS-11"
    },
    {
      id: "DS_ROOM_OFFICE_DS10",
      type: "rect",
      x: 980, y: 460, w: 180, h: 130,
      label: "Department Office\nDS-10"
    },
    {
      id: "DS_ROOM_HOD_DS12",
      type: "rect",
      x: 850, y: 590, w: 130, h: 210,
      label: "HOD Cabin Civil\nDS-12"
    },
    {
      id: "DS_ROOM_LOBBY",
      type: "rect",
      x: 980, y: 590, w: 180, h: 70,
      label: "Lobby",
      selectable: false
    },
    {
      id: "DS_ROOM_PANTRY_DS13",
      type: "rect",
      x: 980, y: 660, w: 60, h: 140,
      label: "Pantry\nDS-13"
    },
    {
      id: "DS_ROOM_TOILET_DS14",
      type: "rect",
      x: 1040, y: 660, w: 60, h: 140,
      label: "Toilet\nDS-14"
    },
    {
      id: "DS_ROOM_TOILET_DS15",
      type: "rect",
      x: 1100, y: 660, w: 60, h: 140,
      label: "Toilet\nDS-15"
    },
    {
      id: "DS_ROOM_STAFF_DS9",
      type: "rect",
      x: 1160, y: 460, w: 220, h: 340,
      label: "Staff Room\nDS-9"
    },

    // ===== PASSAGE =====
    {
      id: "DS_PASSAGE",
      type: "rect",
      x: 0, y: 380, w: 1400, h: 80,
      label: "PASSAGE",
      selectable: false
    },

    // ===== JUNCTION =====
    {
      id: "DS_JUNC",
      type: "circle",
      cx: 700, cy: 420, r: 8,
      label: ""
    }
  ],

  edges: [
    // backbone
    { id: "E_DS_L_C", from: "DS_ROOM_CONTROL_DS4", to: "DS_JUNC" },
    { id: "E_DS_C_R", from: "DS_JUNC", to: "DS_ROOM_CLASS_DS8" },

    // top row neighbours
    { id: "E_DS_DS4_DS5",    from: "DS_ROOM_CONTROL_DS4", to: "DS_ROOM_GEO_DS5" },
    { id: "E_DS_DS5_DS6",    from: "DS_ROOM_GEO_DS5",     to: "DS_ROOM_SURVEY_DS6" },
    { id: "E_DS_DS6_DS7",    from: "DS_ROOM_SURVEY_DS6",  to: "DS_ROOM_TRANS_DS7" },
    { id: "E_DS_DS7_STAIRS", from: "DS_ROOM_TRANS_DS7",   to: "STAIRS_DS" },
    { id: "E_DS_DS7_ELEC",   from: "DS_ROOM_TRANS_DS7",   to: "DS_ROOM_ELEC" },

    // top to passage
    { id: "E_DS_DS4_PASS",    from: "DS_ROOM_CONTROL_DS4", to: "DS_PASSAGE" },
    { id: "E_DS_DS5_PASS",    from: "DS_ROOM_GEO_DS5",     to: "DS_PASSAGE" },
    { id: "E_DS_DS6_PASS",    from: "DS_ROOM_SURVEY_DS6",  to: "DS_PASSAGE" },
    { id: "E_DS_DS7_PASS",    from: "DS_ROOM_TRANS_DS7",   to: "DS_PASSAGE" },
    { id: "E_DS_STAIRS_PASS", from: "STAIRS_DS",           to: "DS_PASSAGE" },
    { id: "E_DS_DS8_PASS",    from: "DS_ROOM_CLASS_DS8",   to: "DS_PASSAGE" },

    // bottom to passage
    { id: "E_DS_DS3_PASS",     from: "DS_ROOM_CLASS_DS3", to: "DS_PASSAGE" },
    { id: "E_DS_DS2_PASS",     from: "DS_ROOM_CLASS_DS2", to: "DS_PASSAGE" },
    { id: "E_DS_DS1_PASS",     from: "DS_ROOM_COMP_DS1",  to: "DS_PASSAGE" },
    { id: "E_DS_BSTAIRS_PASS", from: "STAIRS_DS_BOT",     to: "DS_PASSAGE" },
    { id: "E_DS_DS11_PASS",    from: "DS_ROOM_WAITING_DS11", to: "DS_PASSAGE" },
    { id: "E_DS_DS10_PASS",    from: "DS_ROOM_OFFICE_DS10",  to: "DS_PASSAGE" },
    { id: "E_DS_DS9_PASS",     from: "DS_ROOM_STAFF_DS9", to: "DS_PASSAGE" },

    // bottom-row left neighbours
    { id: "E_DS_DS3_DS2",     from: "DS_ROOM_CLASS_DS3", to: "DS_ROOM_CLASS_DS2" },
    { id: "E_DS_DS2_DS1",     from: "DS_ROOM_CLASS_DS2", to: "DS_ROOM_COMP_DS1" },
    { id: "E_DS_DS1_BSTAIRS", from: "DS_ROOM_COMP_DS1",  to: "STAIRS_DS_BOT" },

    // admin cluster
    { id: "E_DS_DS11_DS10",  from: "DS_ROOM_WAITING_DS11", to: "DS_ROOM_OFFICE_DS10" },
    { id: "E_DS_DS11_DS12",  from: "DS_ROOM_WAITING_DS11", to: "DS_ROOM_HOD_DS12" },
    { id: "E_DS_DS12_LOBBY", from: "DS_ROOM_HOD_DS12",    to: "DS_ROOM_LOBBY" },
    { id: "E_DS_LOBBY_DS13", from: "DS_ROOM_LOBBY",       to: "DS_ROOM_PANTRY_DS13" },
    { id: "E_DS_LOBBY_DS14", from: "DS_ROOM_LOBBY",       to: "DS_ROOM_TOILET_DS14" },
    { id: "E_DS_LOBBY_DS15", from: "DS_ROOM_LOBBY",       to: "DS_ROOM_TOILET_DS15" },
    { id: "E_DS_LOBBY_DS9",  from: "DS_ROOM_LOBBY",       to: "DS_ROOM_STAFF_DS9" }
  ]
};