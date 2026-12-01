export const buildingDFirst = {
  canvas: { width: 1400, height: 820 },

  nodes: [
    // ===== TOP ROW (Labs) =====
    {
      id: "DF_ROOM_METRO_DF4",
      type: "rect",
      x: 20, y: 20, w: 200, h: 260,
      label: "Metrology &\nQuality Control\nLab\nDF-4"
    },
    {
      id: "DF_ROOM_REFRIG_DF5",
      type: "rect",
      x: 220, y: 20, w: 200, h: 260,
      label: "Refrigeration &\nAir Conditioning\nLab\nDF-5"
    },
    {
      id: "DF_ROOM_BME_DF6",
      type: "rect",
      x: 420, y: 20, w: 240, h: 260,
      label: "Basic Mechanical\nEngineering Lab\nDF-6"
    },
    {
      id: "DF_ROOM_ELEC",
      type: "rect",
      x: 530, y: 20, w: 60, h: 90,
      label: "Electrical Room",
      selectable: false
    },

    // ===== STAIRS (TOP) =====
    {
      id: "STAIRS_DF",
      type: "rect",
      x: 660, y: 20, w: 200, h: 260,
      label: "STAIRS"
    },

    // ===== TOP RIGHT (Staff Room) =====
    {
      id: "DF_ROOM_STAFF_DF7",
      type: "rect",
      x: 1020, y: 20, w: 360, h: 260,
      label: "Staff Room\nDF-7"
    },

    // ===== BOTTOM LEFT LABS =====
    {
      id: "DF_ROOM_NETWORK_DF3",
      type: "rect",
      x: 20, y: 460, w: 150, h: 340,
      label: "Network Lab\nDF-3"
    },
    {
      id: "DF_ROOM_CADCAM_DF2B",
      type: "rect",
      x: 170, y: 460, w: 150, h: 340,
      label: "CAD CAM Lab\nDF-2B"
    },
    {
      id: "DF_ROOM_LANG_DF2A",
      type: "rect",
      x: 320, y: 460, w: 160, h: 340,
      label: "Language Lab-2\nDF-2A"
    },
    {
      id: "DF_ROOM_MECH_DF1",
      type: "rect",
      x: 480, y: 460, w: 180, h: 340,
      label: "Mechtronics Lab\nDF-1"
    },

    // ===== BOTTOM CENTER STAIRS =====
    {
      id: "STAIRS_DF_BOT",
      type: "rect",
      x: 660, y: 460, w: 200, h: 340,
      label: "STAIRS",
      selectable: false
    },

    // ===== BOTTOM RIGHT (Class Rooms) =====
    {
      id: "DF_ROOM_CLASS_DF9",
      type: "rect",
      x: 980, y: 460, w: 200, h: 340,
      label: "Class Room\nDF-9"
    },
    {
      id: "DF_ROOM_CLASS_DF8",
      type: "rect",
      x: 1180, y: 460, w: 200, h: 340,
      label: "Class Room\nDF-8"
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
    { id: "E_DF_L_C", from: "DF_ROOM_METRO_DF4", to: "DF_JUNC" },
    { id: "E_DF_C_R", from: "DF_JUNC", to: "DF_ROOM_STAFF_DF7" },

    // top row neighbours
    { id: "E_DF_DF4_DF5",    from: "DF_ROOM_METRO_DF4",  to: "DF_ROOM_REFRIG_DF5" },
    { id: "E_DF_DF5_DF6",    from: "DF_ROOM_REFRIG_DF5", to: "DF_ROOM_BME_DF6" },
    { id: "E_DF_DF6_STAIRS", from: "DF_ROOM_BME_DF6",    to: "STAIRS_DF" },
    { id: "E_DF_DF6_ELEC",   from: "DF_ROOM_BME_DF6",    to: "DF_ROOM_ELEC" },

    // top to passage
    { id: "E_DF_DF4_PASS",    from: "DF_ROOM_METRO_DF4",  to: "DF_PASSAGE" },
    { id: "E_DF_DF5_PASS",    from: "DF_ROOM_REFRIG_DF5", to: "DF_PASSAGE" },
    { id: "E_DF_DF6_PASS",    from: "DF_ROOM_BME_DF6",    to: "DF_PASSAGE" },
    { id: "E_DF_STAIRS_PASS", from: "STAIRS_DF",          to: "DF_PASSAGE" },
    { id: "E_DF_DF7_PASS",    from: "DF_ROOM_STAFF_DF7",  to: "DF_PASSAGE" },

    // bottom to passage
    { id: "E_DF_DF3_PASS",     from: "DF_ROOM_NETWORK_DF3", to: "DF_PASSAGE" },
    { id: "E_DF_DF2B_PASS",    from: "DF_ROOM_CADCAM_DF2B", to: "DF_PASSAGE" },
    { id: "E_DF_DF2A_PASS",    from: "DF_ROOM_LANG_DF2A",   to: "DF_PASSAGE" },
    { id: "E_DF_DF1_PASS",     from: "DF_ROOM_MECH_DF1",    to: "DF_PASSAGE" },
    { id: "E_DF_BSTAIRS_PASS", from: "STAIRS_DF_BOT",       to: "DF_PASSAGE" },
    { id: "E_DF_DF9_PASS",     from: "DF_ROOM_CLASS_DF9",   to: "DF_PASSAGE" },
    { id: "E_DF_DF8_PASS",     from: "DF_ROOM_CLASS_DF8",   to: "DF_PASSAGE" },

    // bottom-row neighbours
    { id: "E_DF_DF3_DF2B",    from: "DF_ROOM_NETWORK_DF3", to: "DF_ROOM_CADCAM_DF2B" },
    { id: "E_DF_DF2B_DF2A",   from: "DF_ROOM_CADCAM_DF2B", to: "DF_ROOM_LANG_DF2A" },
    { id: "E_DF_DF2A_DF1",    from: "DF_ROOM_LANG_DF2A",   to: "DF_ROOM_MECH_DF1" },
    { id: "E_DF_DF1_BSTAIRS", from: "DF_ROOM_MECH_DF1",    to: "STAIRS_DF_BOT" },
    { id: "E_DF_DF9_DF8",     from: "DF_ROOM_CLASS_DF9",   to: "DF_ROOM_CLASS_DF8" }
  ]
};