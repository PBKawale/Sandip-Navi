export const BuildingBBasement = {
  canvas: { width: 1200, height: 800 },

  nodes: [
    // ===== TOP ROW =====
    {
      id: "F1_ROOM_SOM",
      type: "rect",
      x: 40, y: 60, w: 300, h: 200,
      label: "Strength Of Material Lab\nBL-03"
    },
    {
      id: "F1_ROOM_CONCRETE",
      type: "rect",
      x: 360, y: 60, w: 300, h: 200,
      label: "Concrete Technology Lab\nBL-04"
    },
    {
      id: "F1_ROOM_ENV",
      type: "rect",
      x: 680, y: 60, w: 300, h: 200,
      label: "Environmental Engineering Lab\nBL-05"
    },

    // ===== RIGHT SMALL ROOMS =====
    {
      id: "F1_ROOM_BL06",
      type: "rect",
      x: 1000, y: 120, w: 160, h: 80,
      label: "BL-06"
    },
    {
      id: "F1_ROOM_BL07",
      type: "rect",
      x: 1000, y: 210, w: 160, h: 80,
      label: "BL-07"
    },

    // ===== BOTTOM ROW =====
    {
      id: "F1_ROOM_GEO",
      type: "rect",
      x: 40, y: 450, w: 300, h: 200,
      label: "Geotechnical Engineering Lab\nBL-02"
    },
    {
      id: "F1_ROOM_FLUID",
      type: "rect",
      x: 360, y: 450, w: 300, h: 200,
      label: "Fluid Mechanics Lab\nBL-01"
    },

    // ===== PASSAGE =====
    {
      id: "F1_PASSAGE",
      type: "rect",
      x: 0, y: 300, w: 1200, h: 80,
      label: "PASSAGE",
      selectable: false
    },
    {
      id: "ENTRY_B",
      type: "circle",
      cx: 90, cy: 340, r: 16,
      label: "ENTRY"
    },

    // ===== JUNCTION =====
    {
      id: "F1_JUNC_CENTER",
      type: "circle",
      cx: 600, cy: 340, r: 8,
      label: "",
      selectable: false
    },

    // ===== STAIRS (CRITICAL LINK NODE) =====
    {
      id: "STAIRS_F1",
      type: "rect",
      x: 520, y: 420, w: 120, h: 140,
      label: "STAIRS"
    }
  ],

  edges: [
    { id: "E_ENTRY_B_PASS", from: "ENTRY_B", to: "F1_PASSAGE" },

    // corridor backbone
    { id: "E_F1_L_TO_C", from: "F1_ROOM_SOM", to: "F1_JUNC_CENTER" },
    { id: "E_F1_C_TO_R", from: "F1_JUNC_CENTER", to: "F1_ROOM_ENV" },

    // top row
    { id: "E_F1_SOM_CON", from: "F1_ROOM_SOM", to: "F1_ROOM_CONCRETE" },
    { id: "E_F1_CON_ENV", from: "F1_ROOM_CONCRETE", to: "F1_ROOM_ENV" },

    // right block
    { id: "E_F1_ENV_BL06", from: "F1_ROOM_ENV", to: "F1_ROOM_BL06" },
    { id: "E_F1_BL06_BL07", from: "F1_ROOM_BL06", to: "F1_ROOM_BL07" },

    // bottom row
    { id: "E_F1_GEO_FLUID", from: "F1_ROOM_GEO", to: "F1_ROOM_FLUID" },

    // vertical connections
    { id: "E_F1_TOP_PASS", from: "F1_ROOM_CONCRETE", to: "F1_PASSAGE" },
    { id: "E_F1_BOT_PASS", from: "F1_ROOM_FLUID", to: "F1_PASSAGE" },

    // stairs
    { id: "E_F1_PASS_STAIRS", from: "F1_PASSAGE", to: "STAIRS_F1" }
  ]
};
