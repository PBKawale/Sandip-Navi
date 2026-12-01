export const buildingDGround = {
  canvas: { width: 1400, height: 820 },

  nodes: [
    // ===== TOP ROW (Labs) =====
    {
      id: "DG_ROOM_TOM_DG4",
      type: "rect",
      x: 20, y: 20, w: 220, h: 260,
      label: "Theory of\nMachines Lab\nDG-4"
    },
    {
      id: "DG_ROOM_DYN_DG5",
      type: "rect",
      x: 240, y: 20, w: 200, h: 260,
      label: "Dynamics of\nMachines Lab\nDG-5"
    },
    {
      id: "DG_ROOM_DIG_DG6",
      type: "rect",
      x: 440, y: 20, w: 220, h: 260,
      label: "Digital\nElectronics Lab\nDG-6"
    },
    {
      id: "DG_ROOM_ELEC",
      type: "rect",
      x: 540, y: 20, w: 60, h: 90,
      label: "Electrical Room",
      selectable: false
    },

    // ===== STAIRS =====
    {
      id: "STAIRS_DG",
      type: "rect",
      x: 660, y: 20, w: 200, h: 260,
      label: "STAIRS"
    },

    // ===== UG SEMINAR HALL & DG-7 =====
    {
      id: "DG_ROOM_DG7",
      type: "rect",
      x: 1100, y: 20, w: 280, h: 90,
      label: "DG-7"
    },
    {
      id: "DG_ROOM_UGSEM",
      type: "rect",
      x: 1100, y: 110, w: 280, h: 170,
      label: "UG\nSeminar Hall",
      selectable: false
    },

    // ===== BOTTOM LEFT (Class Rooms) =====
    {
      id: "DG_ROOM_CLASS_DG3",
      type: "rect",
      x: 20, y: 460, w: 175, h: 340,
      label: "Class Room\nDG-3"
    },
    {
      id: "DG_ROOM_CLASS_DG2",
      type: "rect",
      x: 195, y: 460, w: 175, h: 340,
      label: "Class Room\nDG-2"
    },
    {
      id: "DG_ROOM_CLASS_DG1",
      type: "rect",
      x: 370, y: 460, w: 195, h: 340,
      label: "Class Room\nDG-1"
    },

    // ===== BOTTOM CENTER STAIRS =====
    {
      id: "STAIRS_DG_BOT",
      type: "rect",
      x: 565, y: 460, w: 200, h: 340,
      label: "STAIRS",
      selectable: false
    },

    // ===== BOTTOM RIGHT ADMIN CLUSTER =====
    {
      id: "DG_ROOM_OFFICE_DG9",
      type: "rect",
      x: 870, y: 460, w: 130, h: 130,
      label: "Department Office\nDG-9"
    },
    {
      id: "DG_ROOM_WAITING_DG8",
      type: "rect",
      x: 1000, y: 460, w: 130, h: 130,
      label: "Waiting\nDG-8"
    },
    {
      id: "DG_ROOM_HOD_DG10",
      type: "rect",
      x: 870, y: 590, w: 130, h: 210,
      label: "HOD Cabin Mech.\nDG-10"
    },
    {
      id: "DG_ROOM_LOBBY",
      type: "rect",
      x: 1000, y: 590, w: 240, h: 70,
      label: "Lobby",
      selectable: false
    },
    {
      id: "DG_ROOM_AP_DG11",
      type: "rect",
      x: 1000, y: 660, w: 75, h: 140,
      label: "AP Cabin\nDG-11"
    },
    {
      id: "DG_ROOM_PANTRY_DG12",
      type: "rect",
      x: 1075, y: 660, w: 60, h: 140,
      label: "Pantry\nDG-12"
    },
    {
      id: "DG_ROOM_TOILET_DG13",
      type: "rect",
      x: 1135, y: 660, w: 50, h: 140,
      label: "Toilet\nDG-13"
    },
    {
      id: "DG_ROOM_TOILET_DG14",
      type: "rect",
      x: 1185, y: 660, w: 55, h: 140,
      label: "Toilet\nDG-14"
    },
    {
      id: "DG_ROOM_GREEN_DG15",
      type: "rect",
      x: 1240, y: 460, w: 140, h: 340,
      label: "Green Room\nDG-15"
    },

    // ===== PASSAGE =====
    {
      id: "DG_PASSAGE",
      type: "rect",
      x: 0, y: 380, w: 1400, h: 80,
      label: "PASSAGE",
      selectable: false
    },

    // ===== JUNCTION =====
    {
      id: "DG_JUNC",
      type: "circle",
      cx: 700, cy: 420, r: 8,
      label: ""
    }
  ],

  edges: [
    // backbone
    { id: "E_DG_L_C", from: "DG_ROOM_TOM_DG4", to: "DG_JUNC" },
    { id: "E_DG_C_R", from: "DG_JUNC", to: "DG_ROOM_DG7" },

    // top row neighbours
    { id: "E_DG_DG4_DG5",    from: "DG_ROOM_TOM_DG4", to: "DG_ROOM_DYN_DG5" },
    { id: "E_DG_DG5_DG6",    from: "DG_ROOM_DYN_DG5", to: "DG_ROOM_DIG_DG6" },
    { id: "E_DG_DG6_STAIRS", from: "DG_ROOM_DIG_DG6", to: "STAIRS_DG" },
    { id: "E_DG_DG6_ELEC",   from: "DG_ROOM_DIG_DG6", to: "DG_ROOM_ELEC" },
    { id: "E_DG_DG7_UGSEM",  from: "DG_ROOM_DG7",     to: "DG_ROOM_UGSEM" },

    // top to passage
    { id: "E_DG_DG4_PASS",    from: "DG_ROOM_TOM_DG4", to: "DG_PASSAGE" },
    { id: "E_DG_DG5_PASS",    from: "DG_ROOM_DYN_DG5", to: "DG_PASSAGE" },
    { id: "E_DG_DG6_PASS",    from: "DG_ROOM_DIG_DG6", to: "DG_PASSAGE" },
    { id: "E_DG_STAIRS_PASS", from: "STAIRS_DG",       to: "DG_PASSAGE" },
    { id: "E_DG_UGSEM_PASS",  from: "DG_ROOM_UGSEM",   to: "DG_PASSAGE" },

    // bottom to passage
    { id: "E_DG_DG3_PASS",    from: "DG_ROOM_CLASS_DG3", to: "DG_PASSAGE" },
    { id: "E_DG_DG2_PASS",    from: "DG_ROOM_CLASS_DG2", to: "DG_PASSAGE" },
    { id: "E_DG_DG1_PASS",    from: "DG_ROOM_CLASS_DG1", to: "DG_PASSAGE" },
    { id: "E_DG_BSTAIRS_PASS",from: "STAIRS_DG_BOT",     to: "DG_PASSAGE" },
    { id: "E_DG_DG9_PASS",    from: "DG_ROOM_OFFICE_DG9",to: "DG_PASSAGE" },
    { id: "E_DG_DG8_PASS",    from: "DG_ROOM_WAITING_DG8",to: "DG_PASSAGE" },
    { id: "E_DG_DG15_PASS",   from: "DG_ROOM_GREEN_DG15",to: "DG_PASSAGE" },

    // bottom-row left neighbours
    { id: "E_DG_DG3_DG2",     from: "DG_ROOM_CLASS_DG3", to: "DG_ROOM_CLASS_DG2" },
    { id: "E_DG_DG2_DG1",     from: "DG_ROOM_CLASS_DG2", to: "DG_ROOM_CLASS_DG1" },
    { id: "E_DG_DG1_BSTAIRS", from: "DG_ROOM_CLASS_DG1", to: "STAIRS_DG_BOT" },

    // admin cluster
    { id: "E_DG_DG9_DG8",      from: "DG_ROOM_OFFICE_DG9", to: "DG_ROOM_WAITING_DG8" },
    { id: "E_DG_DG9_DG10",     from: "DG_ROOM_OFFICE_DG9", to: "DG_ROOM_HOD_DG10" },
    { id: "E_DG_DG10_LOBBY",   from: "DG_ROOM_HOD_DG10",   to: "DG_ROOM_LOBBY" },
    { id: "E_DG_LOBBY_DG11",   from: "DG_ROOM_LOBBY",      to: "DG_ROOM_AP_DG11" },
    { id: "E_DG_LOBBY_DG12",   from: "DG_ROOM_LOBBY",      to: "DG_ROOM_PANTRY_DG12" },
    { id: "E_DG_LOBBY_DG13",   from: "DG_ROOM_LOBBY",      to: "DG_ROOM_TOILET_DG13" },
    { id: "E_DG_LOBBY_DG14",   from: "DG_ROOM_LOBBY",      to: "DG_ROOM_TOILET_DG14" },
    { id: "E_DG_LOBBY_DG15",   from: "DG_ROOM_LOBBY",      to: "DG_ROOM_GREEN_DG15" }
  ]
};