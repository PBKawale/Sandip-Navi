export const buildingDGround = {
  canvas: { width: 1400, height: 820 },

  nodes: [
    // ===== TOP LEFT (Micro Controller + Central Store) =====
    {
      id: "DG_ROOM_MICRO_EG6",
      type: "rect",
      x: 20, y: 20, w: 310, h: 260,
      label: "Micro\nController Lab\nEG-6"
    },
    {
      id: "DG_ROOM_CENTRAL_EG7",
      type: "rect",
      x: 330, y: 20, w: 290, h: 260,
      label: "Central Store\nEG-7"
    },

    // ===== STAIRS =====
    {
      id: "STAIRS_DG",
      type: "rect",
      x: 620, y: 20, w: 200, h: 260,
      label: "STAIRS"
    },

    // ===== TOP RIGHT (PLC + Power Electronic) =====
    {
      id: "DG_ROOM_PLC_EG1",
      type: "rect",
      x: 1000, y: 20, w: 200, h: 260,
      label: "PLC &\nPower System Lab\nEG-1"
    },
    {
      id: "DG_ROOM_POWER_EG2",
      type: "rect",
      x: 1200, y: 20, w: 180, h: 260,
      label: "Power\nElectronic Lab\nEG-2"
    },

    // ===== BOTTOM LEFT (Basic Electrical + High Voltage) =====
    {
      id: "DG_ROOM_BASIC_EG5",
      type: "rect",
      x: 20, y: 460, w: 290, h: 340,
      label: "Basic Electrical\nLab\nEG-5"
    },
    {
      id: "DG_ROOM_HV_EG4",
      type: "rect",
      x: 310, y: 460, w: 400, h: 340,
      label: "High Voltage\nEngineering /\nMaterial Science\nLab\nEG-4"
    },

    // ===== BOTTOM RIGHT (Lift + EMI Lab) =====
    {
      id: "DG_ROOM_LIFT",
      type: "rect",
      x: 900, y: 530, w: 240, h: 270,
      label: "Lift",
      selectable: false
    },
    {
      id: "DG_ROOM_EMI_EG3",
      type: "rect",
      x: 1140, y: 460, w: 240, h: 340,
      label: "EMI Lab\nEG-3"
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
    { id: "E_DG_L_C", from: "DG_ROOM_MICRO_EG6", to: "DG_JUNC" },
    { id: "E_DG_C_R", from: "DG_JUNC", to: "DG_ROOM_POWER_EG2" },

    // top row neighbours
    { id: "E_DG_EG6_EG7",    from: "DG_ROOM_MICRO_EG6",   to: "DG_ROOM_CENTRAL_EG7" },
    { id: "E_DG_EG7_STAIRS", from: "DG_ROOM_CENTRAL_EG7", to: "STAIRS_DG" },
    { id: "E_DG_EG1_EG2",    from: "DG_ROOM_PLC_EG1",     to: "DG_ROOM_POWER_EG2" },

    // top to passage
    { id: "E_DG_EG6_PASS",    from: "DG_ROOM_MICRO_EG6",   to: "DG_PASSAGE" },
    { id: "E_DG_EG7_PASS",    from: "DG_ROOM_CENTRAL_EG7", to: "DG_PASSAGE" },
    { id: "E_DG_STAIRS_PASS", from: "STAIRS_DG",           to: "DG_PASSAGE" },
    { id: "E_DG_EG1_PASS",    from: "DG_ROOM_PLC_EG1",     to: "DG_PASSAGE" },
    { id: "E_DG_EG2_PASS",    from: "DG_ROOM_POWER_EG2",   to: "DG_PASSAGE" },

    // bottom to passage
    { id: "E_DG_EG5_PASS",  from: "DG_ROOM_BASIC_EG5", to: "DG_PASSAGE" },
    { id: "E_DG_EG4_PASS",  from: "DG_ROOM_HV_EG4",    to: "DG_PASSAGE" },
    { id: "E_DG_LIFT_PASS", from: "DG_ROOM_LIFT",      to: "DG_PASSAGE" },
    { id: "E_DG_EG3_PASS",  from: "DG_ROOM_EMI_EG3",   to: "DG_PASSAGE" },

    // bottom neighbours
    { id: "E_DG_EG5_EG4",  from: "DG_ROOM_BASIC_EG5", to: "DG_ROOM_HV_EG4" },
    { id: "E_DG_LIFT_EG3", from: "DG_ROOM_LIFT",      to: "DG_ROOM_EMI_EG3" }
  ]
};
