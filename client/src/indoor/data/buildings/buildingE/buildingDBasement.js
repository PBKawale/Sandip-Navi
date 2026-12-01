export const buildingDBasement = {
  canvas: { width: 1400, height: 820 },

  nodes: [
    // ===== TOP LEFT (Store Room) =====
    {
      id: "DB_ROOM_STORE_EL05",
      type: "rect",
      x: 20, y: 20, w: 300, h: 180,
      label: "EL-05"
    },
    {
      id: "DB_ROOM_STORE_EL04",
      type: "rect",
      x: 20, y: 200, w: 300, h: 240,
      label: "Store Room\nEL-04"
    },

    // ===== TOP CENTER (Thermal Lab) =====
    {
      id: "DB_ROOM_THERMAL_EL01",
      type: "rect",
      x: 320, y: 20, w: 720, h: 260,
      label: "Thermal Lab\nEL-01"
    },

    // ===== TOP RIGHT (Girls Common Room) =====
    {
      id: "DB_ROOM_GIRLS_EL02",
      type: "rect",
      x: 1040, y: 20, w: 340, h: 260,
      label: "Girls Common Room\nEL-02"
    },

    // ===== STAIRS =====
    {
      id: "STAIRS_DB",
      type: "rect",
      x: 540, y: 540, w: 180, h: 260,
      label: "STAIRS"
    },

    // ===== BOTTOM (Powerplant Engineering Lab) =====
    {
      id: "DB_ROOM_POWER_EL03",
      type: "rect",
      x: 720, y: 540, w: 500, h: 260,
      label: "Powerplant\nEngineering Lab\nEL-03"
    },

    // ===== PASSAGE =====
    {
      id: "DB_PASSAGE",
      type: "rect",
      x: 0, y: 440, w: 1400, h: 100,
      label: "PASSAGE",
      selectable: false
    },
    {
      id: "ENTRY_E",
      type: "circle",
      cx: 110, cy: 490, r: 16,
      label: "ENTRY"
    },

    // ===== JUNCTION =====
    {
      id: "DB_JUNC",
      type: "circle",
      cx: 700, cy: 490, r: 8,
      label: ""
    }
  ],

  edges: [
    { id: "E_ENTRY_E_PASS", from: "ENTRY_E", to: "DB_PASSAGE" },

    // backbone
    { id: "E_DB_L_C", from: "DB_ROOM_STORE_EL04", to: "DB_JUNC" },
    { id: "E_DB_C_R", from: "DB_JUNC", to: "DB_ROOM_GIRLS_EL02" },

    // top row neighbours
    { id: "E_DB_EL05_EL04",    from: "DB_ROOM_STORE_EL05",   to: "DB_ROOM_STORE_EL04" },
    { id: "E_DB_EL04_THERMAL", from: "DB_ROOM_STORE_EL04",   to: "DB_ROOM_THERMAL_EL01" },
    { id: "E_DB_THERMAL_GIRLS",from: "DB_ROOM_THERMAL_EL01", to: "DB_ROOM_GIRLS_EL02" },

    // top to passage
    { id: "E_DB_EL04_PASS",    from: "DB_ROOM_STORE_EL04",   to: "DB_PASSAGE" },
    { id: "E_DB_THERMAL_PASS", from: "DB_ROOM_THERMAL_EL01", to: "DB_PASSAGE" },
    { id: "E_DB_GIRLS_PASS",   from: "DB_ROOM_GIRLS_EL02",   to: "DB_PASSAGE" },

    // bottom to passage
    { id: "E_DB_STAIRS_PASS", from: "STAIRS_DB",          to: "DB_PASSAGE" },
    { id: "E_DB_POWER_PASS",  from: "DB_ROOM_POWER_EL03", to: "DB_PASSAGE" },

    // bottom neighbours
    { id: "E_DB_STAIRS_POWER", from: "STAIRS_DB", to: "DB_ROOM_POWER_EL03" }
  ]
};
