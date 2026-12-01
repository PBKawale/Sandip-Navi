export const buildingCGround = {
  canvas: { width: 1200, height: 800 },

  nodes: [
    // ===== LEFT TOP =====
    {
      id: "G2_ROOM_CLASS1",
      type: "rect",
      x: 40, y: 60, w: 260, h: 200,
      label: "Class Room\nCG-12"
    },
    {
      id: "G2_ROOM_CLASS2",
      type: "rect",
      x: 320, y: 60, w: 260, h: 200,
      label: "Class Room\nCG-13"
    },

    // ===== RIGHT COMPLEX (FIXED SPACING) =====
    {
      id: "G2_ROOM_HOD",
      type: "rect",
      x: 670, y: 60, w: 430, h: 140,
      label: "HOD Cabin and\nDeparment Area"
    },
    
    {
      id: "G2_ROOM_WAITING",
      type: "rect",
      x: 900, y: 210, w: 200, h: 140,
      label: "Waiting\nCG-3"
    },

   


    // ===== SEMINAR =====
    {
      id: "G2_ROOM_SEMINAR",
      type: "rect",
      x: 900, y: 380, w: 210, h: 300,
      label: "Seminar Hall\nCG-9"
    },

    // ===== BOTTOM =====
    {
      id: "G2_ROOM_CLASS3",
      type: "rect",
      x: 40, y: 450, w: 260, h: 200,
      label: "Class Room\nCG-11"
    },
    {
      id: "G2_ROOM_STAFF",
      type: "rect",
      x: 320, y: 450, w: 260, h: 200,
      label: "Staff Room\nCG-10"
    },

    // ===== PASSAGE =====
    {
      id: "G2_PASSAGE",
      type: "rect",
      x: 0, y: 360, w: 880, h: 80,
      label: "PASSAGE",
      selectable: false
    },

    // ===== STAIRS =====
    {
      id: "STAIRS_G2",
      type: "rect",
      x: 590, y: 60, w: 60, h: 200,
      label: "STAIRS"
    }
  ],

  edges: [
    // top rooms → passage
    { id: "E_G2_C1_PASS",      from: "G2_ROOM_CLASS1",   to: "G2_PASSAGE" },
    { id: "E_G2_C2_PASS",      from: "G2_ROOM_CLASS2",   to: "G2_PASSAGE" },
    { id: "E_G2_HOD_PASS",     from: "G2_ROOM_HOD",      to: "G2_PASSAGE" },
    { id: "E_G2_OFF_PASS",     from: "G2_ROOM_OFFICE",   to: "G2_PASSAGE" },
    { id: "E_G2_WAIT_PASS",    from: "G2_ROOM_WAITING",  to: "G2_PASSAGE" },
    { id: "E_G2_AP_PASS",      from: "G2_ROOM_AP",       to: "G2_PASSAGE" },
    { id: "E_G2_PANTRY_PASS",  from: "G2_ROOM_PANTRY",   to: "G2_PASSAGE" },
    { id: "E_G2_TOILET_PASS",  from: "G2_ROOM_TOILET1",  to: "G2_PASSAGE" },

    // bottom rooms → passage
    { id: "E_G2_CLASS3_PASS",  from: "G2_ROOM_CLASS3",   to: "G2_PASSAGE" },
    { id: "E_G2_STAFF_PASS",   from: "G2_ROOM_STAFF",    to: "G2_PASSAGE" },
    { id: "E_G2_SEM_PASS",     from: "G2_ROOM_SEMINAR",  to: "G2_PASSAGE" },

    // passage → stairs
    { id: "E_G2_PASS_STAIRS",  from: "G2_PASSAGE",       to: "STAIRS_G2" },
  ]
};