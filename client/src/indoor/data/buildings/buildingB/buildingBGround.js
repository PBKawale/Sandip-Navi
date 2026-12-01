export const buildingBGround = {
  canvas: { width: 1200, height: 800 },

  nodes: [
    // ===== ROOMS =====
    {
      id: "GF_ROOM_CLASS_1",
      type: "rect",
      x: 40, y: 60, w: 260, h: 200,
      label: "Class Room\nBG-3"
    },
    {
      id: "GF_ROOM_UG_COMM",
      type: "rect",
      x: 320, y: 60, w: 260, h: 200,
      label: "UG Communication Lab\nBG-4"
    },
    {
      id: "GF_ROOM_GIRLS",
      type: "rect",
      x: 600, y: 60, w: 140, h: 200,
      label: "Girls Common Room\nBG-5"
    },
    {
      id: "GF_ROOM_RESEARCH",
      type: "rect",
      x: 900, y: 60, w: 240, h: 200,
      label: "PG Lab-1 / Research Lab\nBG-6"
    },

    {
      id: "GF_ROOM_CLASS_2",
      type: "rect",
      x: 40, y: 450, w: 260, h: 200,
      label: "Class Room\nBG-2"
    },
    {
      id: "GF_ROOM_PG_CLASS",
      type: "rect",
      x: 320, y: 450, w: 260, h: 200,
      label: "PG Class Room\nBG-1"
    },

    {
      id: "GF_ROOM_WAITING",
      type: "rect",
      x: 700, y: 450, w: 140, h: 120,
      label: "Waiting\nBG-11"
    },
    {
      id: "GF_ROOM_OFFICE",
      type: "rect",
      x: 860, y: 450, w: 180, h: 120,
      label: "Department Office\nBG-12"
    },
    {
      id: "GF_ROOM_STAFF",
      type: "rect",
      x: 1060, y: 450, w: 140, h: 200,
      label: "Staff Room\nBG-7"
    },

    // ===== PASSAGE =====
    {
      id: "GF_PASSAGE_MAIN",
      type: "rect",
      x: 0, y: 300, w: 1200, h: 80,
      label: "PASSAGE",
      selectable: false
    },

    // ===== JUNCTIONS =====
    {
      id: "GF_JUNC_CENTER",
      type: "circle",
      cx: 600, cy: 340, r: 8,
      label: "",
      selectable: false
    },

    // ===== STAIRS =====
    {
      id: "GF_STAIRS",
      type: "rect",
      x: 520, y: 420, w: 120, h: 140,
      label: "STAIRS"
    }
  ],

  edges: [
    // ===== Corridor backbone =====
    {
      id: "E_GF_LEFT_TO_CENTER",
      from: "GF_ROOM_CLASS_1",
      to: "GF_JUNC_CENTER"
    },
    {
      id: "E_GF_CENTER_TO_RIGHT",
      from: "GF_JUNC_CENTER",
      to: "GF_ROOM_RESEARCH"
    },

    // ===== Top row connections =====
    {
      id: "E_GF_CLASS_TO_COMM",
      from: "GF_ROOM_CLASS_1",
      to: "GF_ROOM_UG_COMM"
    },
    {
      id: "E_GF_COMM_TO_GIRLS",
      from: "GF_ROOM_UG_COMM",
      to: "GF_ROOM_GIRLS"
    },
    {
      id: "E_GF_GIRLS_TO_RESEARCH",
      from: "GF_ROOM_GIRLS",
      to: "GF_ROOM_RESEARCH"
    },

    // ===== Bottom row =====
    {
      id: "E_GF_CLASS2_TO_PG",
      from: "GF_ROOM_CLASS_2",
      to: "GF_ROOM_PG_CLASS"
    },

    // ===== Vertical connections =====
    {
      id: "E_GF_TOP_TO_PASSAGE_1",
      from: "GF_ROOM_UG_COMM",
      to: "GF_PASSAGE_MAIN"
    },
    {
      id: "E_GF_BOTTOM_TO_PASSAGE_1",
      from: "GF_ROOM_PG_CLASS",
      to: "GF_PASSAGE_MAIN"
    },

    // ===== Right block =====
    {
      id: "E_GF_PASSAGE_TO_WAITING",
      from: "GF_PASSAGE_MAIN",
      to: "GF_ROOM_WAITING"
    },
    {
      id: "E_GF_WAITING_TO_OFFICE",
      from: "GF_ROOM_WAITING",
      to: "GF_ROOM_OFFICE"
    },
    {
      id: "E_GF_OFFICE_TO_STAFF",
      from: "GF_ROOM_OFFICE",
      to: "GF_ROOM_STAFF"
    },

    // ===== Stairs =====
    {
      id: "E_GF_PASSAGE_TO_STAIRS",
      from: "GF_PASSAGE_MAIN",
      to: "GF_STAIRS"
    }
  ]
};