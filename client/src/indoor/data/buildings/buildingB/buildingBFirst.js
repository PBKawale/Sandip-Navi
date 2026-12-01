export const BuildingBFirst = {
  canvas: { width: 1200, height: 800 },

  nodes: [
    // ===== TOP ROW =====
    {
      id: "F2_ROOM_SSDC",
      type: "rect",
      x: 40, y: 60, w: 300, h: 200,
      label: "UG SSDC Lab\nBF-3"
    },
    {
      id: "F2_ROOM_COMM",
      type: "rect",
      x: 360, y: 60, w: 300, h: 200,
      label: "Communication Lab\nBF-4"
    },
    {
      id: "F2_ROOM_TUTORIAL",
      type: "rect",
      x: 680, y: 60, w: 200, h: 200,
      label: "UG Tutorial Room\nBF-5"
    },
    {
      id: "F2_ROOM_VLSI",
      type: "rect",
      x: 900, y: 60, w: 260, h: 200,
      label: "Digital Electronics &\nVLSI Design Lab\nBF-6"
    },

    // ===== BOTTOM ROW =====
    {
      id: "F2_ROOM_MEASURE",
      type: "rect",
      x: 40, y: 450, w: 300, h: 200,
      label: "UG Measurement / NAP Lab\nBF-2"
    },
    {
      id: "F2_ROOM_MICRO",
      type: "rect",
      x: 360, y: 450, w: 300, h: 200,
      label: "UG Microprocessor Lab\nBF-1"
    },
    {
      id: "F2_ROOM_LANG",
      type: "rect",
      x: 720, y: 450, w: 220, h: 200,
      label: "Language Lab\nBF-8"
    },
    {
      id: "F2_ROOM_CLASS",
      type: "rect",
      x: 960, y: 450, w: 220, h: 200,
      label: "Class Room\nBF-7"
    },

    // ===== PASSAGE =====
    {
      id: "F2_PASSAGE",
      type: "rect",
      x: 0, y: 300, w: 1200, h: 80,
      label: "PASSAGE",
      selectable: false
    },

    // ===== JUNCTION =====
    {
      id: "F2_JUNC_CENTER",
      type: "circle",
      cx: 600, cy: 340, r: 8,
      label: "",
      selectable: false
    },

    // ===== STAIRS =====
    {
      id: "STAIRS_F2",
      type: "rect",
      x: 520, y: 420, w: 120, h: 140,
      label: "STAIRS"
    }
  ],

  edges: [
    // corridor backbone
    { id: "E_F2_L_TO_C", from: "F2_ROOM_SSDC", to: "F2_JUNC_CENTER" },
    { id: "E_F2_C_TO_R", from: "F2_JUNC_CENTER", to: "F2_ROOM_VLSI" },

    // top row
    { id: "E_F2_SSDC_COMM", from: "F2_ROOM_SSDC", to: "F2_ROOM_COMM" },
    { id: "E_F2_COMM_TUTOR", from: "F2_ROOM_COMM", to: "F2_ROOM_TUTORIAL" },
    { id: "E_F2_TUTOR_VLSI", from: "F2_ROOM_TUTORIAL", to: "F2_ROOM_VLSI" },

    // bottom row
    { id: "E_F2_MEASURE_MICRO", from: "F2_ROOM_MEASURE", to: "F2_ROOM_MICRO" },
    { id: "E_F2_MICRO_LANG", from: "F2_ROOM_MICRO", to: "F2_ROOM_LANG" },
    { id: "E_F2_LANG_CLASS", from: "F2_ROOM_LANG", to: "F2_ROOM_CLASS" },

    // vertical connections
    { id: "E_F2_TOP_PASS", from: "F2_ROOM_COMM", to: "F2_PASSAGE" },
    { id: "E_F2_BOT_PASS", from: "F2_ROOM_MICRO", to: "F2_PASSAGE" },

    // stairs
    { id: "E_F2_PASS_STAIRS", from: "F2_PASSAGE", to: "STAIRS_F2" }
  ]
};