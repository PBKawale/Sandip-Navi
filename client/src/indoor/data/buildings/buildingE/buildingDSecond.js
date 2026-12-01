export const buildingDSecond = {
  canvas: { width: 1400, height: 820 },

  nodes: [
    // ===== TOP LEFT (Language Lab + Computer Lab) =====
    {
      id: "DS_ROOM_LANG_ES11",
      type: "rect",
      x: 20, y: 20, w: 260, h: 340,
      label: "Language Lab-2\nES-11"
    },
    {
      id: "DS_ROOM_COMP_ES12",
      type: "rect",
      x: 280, y: 20, w: 340, h: 340,
      label: "Computer Lab\nES-12"
    },

    // ===== STAIRS =====
    {
      id: "STAIRS_DS",
      type: "rect",
      x: 620, y: 20, w: 180, h: 340,
      label: "STAIRS"
    },

    // ===== TOP RIGHT CLUSTER =====
    {
      id: "DS_ROOM_HOD_ES3",
      type: "rect",
      x: 900, y: 20, w: 120, h: 170,
      label: "HOD Cabin Elec.\nES-3"
    },
    {
      id: "DS_ROOM_TOILET_EF1",
      type: "rect",
      x: 1020, y: 20, w: 70, h: 90,
      label: "Toilet\nEF-1"
    },
    {
      id: "DS_ROOM_TOILET_ES3B",
      type: "rect",
      x: 1090, y: 20, w: 70, h: 90,
      label: "Toilet\nES-3"
    },
    {
      id: "DS_ROOM_TOILET_ES9",
      type: "rect",
      x: 1160, y: 20, w: 70, h: 90,
      label: "Toilet\nES-9"
    },
    {
      id: "DS_ROOM_LOBBY",
      type: "rect",
      x: 1020, y: 110, w: 210, h: 80,
      label: "Lobby",
      selectable: false
    },
    {
      id: "DS_ROOM_STAFF",
      type: "rect",
      x: 1230, y: 20, w: 150, h: 170,
      label: "Staff Room",
      selectable: false
    },
    {
      id: "DS_ROOM_WAITING_ES3C",
      type: "rect",
      x: 900, y: 190, w: 120, h: 170,
      label: "Waiting\nES-3"
    },
    {
      id: "DS_ROOM_OFFICE_ES2",
      type: "rect",
      x: 1020, y: 190, w: 150, h: 170,
      label: "Department Office\nES-2"
    },
    {
      id: "DS_ROOM_STORE",
      type: "rect",
      x: 1170, y: 190, w: 50, h: 90,
      label: "Store Room",
      selectable: false
    },
    {
      id: "DS_ROOM_WAITING2",
      type: "rect",
      x: 1170, y: 280, w: 50, h: 80,
      label: "Waiting",
      selectable: false
    },
    {
      id: "DS_ROOM_EF7",
      type: "rect",
      x: 1220, y: 190, w: 160, h: 85,
      label: "EF-7"
    },
    {
      id: "DS_ROOM_RECEPTION_ES7",
      type: "rect",
      x: 1220, y: 275, w: 160, h: 85,
      label: "Reception Area\nES-7"
    },

    // ===== BOTTOM LEFT (Class Rooms) =====
    {
      id: "DS_ROOM_CLASS_ES10",
      type: "rect",
      x: 20, y: 460, w: 190, h: 340,
      label: "Class Room\nES-10"
    },
    {
      id: "DS_ROOM_CLASS_ES9",
      type: "rect",
      x: 210, y: 460, w: 400, h: 340,
      label: "Class Room\nES-9"
    },

    // ===== BOTTOM RIGHT (Lift + Class Room) =====
    {
      id: "DS_ROOM_LIFT",
      type: "rect",
      x: 900, y: 530, w: 220, h: 270,
      label: "Lift",
      selectable: false
    },
    {
      id: "DS_ROOM_CLASS_EF6",
      type: "rect",
      x: 1120, y: 460, w: 260, h: 340,
      label: "Class Room\nEF-6"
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
    { id: "E_DS_L_C", from: "DS_ROOM_LANG_ES11", to: "DS_JUNC" },
    { id: "E_DS_C_R", from: "DS_JUNC", to: "DS_ROOM_EF7" },

    // top row neighbours
    { id: "E_DS_ES11_ES12",   from: "DS_ROOM_LANG_ES11", to: "DS_ROOM_COMP_ES12" },
    { id: "E_DS_ES12_STAIRS", from: "DS_ROOM_COMP_ES12", to: "STAIRS_DS" },

    // top to passage
    { id: "E_DS_ES11_PASS",   from: "DS_ROOM_LANG_ES11",    to: "DS_PASSAGE" },
    { id: "E_DS_ES12_PASS",   from: "DS_ROOM_COMP_ES12",    to: "DS_PASSAGE" },
    { id: "E_DS_STAIRS_PASS", from: "STAIRS_DS",            to: "DS_PASSAGE" },
    { id: "E_DS_ES3_PASS",    from: "DS_ROOM_HOD_ES3",      to: "DS_PASSAGE" },
    { id: "E_DS_ES3C_PASS",   from: "DS_ROOM_WAITING_ES3C", to: "DS_PASSAGE" },
    { id: "E_DS_ES2_PASS",    from: "DS_ROOM_OFFICE_ES2",   to: "DS_PASSAGE" },
    { id: "E_DS_ES7_PASS",    from: "DS_ROOM_RECEPTION_ES7",to: "DS_PASSAGE" },

    // top cluster internal
    { id: "E_DS_ES3_LOBBY",   from: "DS_ROOM_HOD_ES3",       to: "DS_ROOM_LOBBY" },
    { id: "E_DS_LOBBY_EF1",   from: "DS_ROOM_LOBBY",         to: "DS_ROOM_TOILET_EF1" },
    { id: "E_DS_LOBBY_ES3B",  from: "DS_ROOM_LOBBY",         to: "DS_ROOM_TOILET_ES3B" },
    { id: "E_DS_LOBBY_ES9",   from: "DS_ROOM_LOBBY",         to: "DS_ROOM_TOILET_ES9" },
    { id: "E_DS_LOBBY_STAFF", from: "DS_ROOM_LOBBY",         to: "DS_ROOM_STAFF" },
    { id: "E_DS_ES3_ES3C",    from: "DS_ROOM_HOD_ES3",       to: "DS_ROOM_WAITING_ES3C" },
    { id: "E_DS_ES3C_ES2",    from: "DS_ROOM_WAITING_ES3C",  to: "DS_ROOM_OFFICE_ES2" },
    { id: "E_DS_ES2_STORE",   from: "DS_ROOM_OFFICE_ES2",    to: "DS_ROOM_STORE" },
    { id: "E_DS_ES2_WAIT2",   from: "DS_ROOM_OFFICE_ES2",    to: "DS_ROOM_WAITING2" },
    { id: "E_DS_ES2_EF7",     from: "DS_ROOM_OFFICE_ES2",    to: "DS_ROOM_EF7" },
    { id: "E_DS_EF7_ES7",     from: "DS_ROOM_EF7",           to: "DS_ROOM_RECEPTION_ES7" },

    // bottom to passage
    { id: "E_DS_ES10_PASS", from: "DS_ROOM_CLASS_ES10", to: "DS_PASSAGE" },
    { id: "E_DS_BES9_PASS", from: "DS_ROOM_CLASS_ES9",  to: "DS_PASSAGE" },
    { id: "E_DS_LIFT_PASS", from: "DS_ROOM_LIFT",       to: "DS_PASSAGE" },
    { id: "E_DS_EF6_PASS",  from: "DS_ROOM_CLASS_EF6",  to: "DS_PASSAGE" },

    // bottom neighbours
    { id: "E_DS_ES10_ES9",  from: "DS_ROOM_CLASS_ES10", to: "DS_ROOM_CLASS_ES9" },
    { id: "E_DS_LIFT_EF6",  from: "DS_ROOM_LIFT",       to: "DS_ROOM_CLASS_EF6" }
  ]
};
