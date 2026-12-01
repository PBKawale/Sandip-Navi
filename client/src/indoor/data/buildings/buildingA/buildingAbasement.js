export const buildingAbasement = {
  canvas: { width: 1000, height: 750 },

  nodes: [
    // ── DECORATION ──────────────────────────────────────────────────
    { id: "b-outer-wall",       label: "", type: "rect", selectable: false, x: 40,  y: 30,  w: 920, h: 700, rx: 0, ry: 0 },
    { id: "b-wall-h-top",       label: "", type: "rect", selectable: false, x: 40,  y: 370, w: 920, h: 4,   rx: 0, ry: 0 },
    { id: "b-wall-h-bottom",    label: "", type: "rect", selectable: false, x: 40,  y: 440, w: 920, h: 4,   rx: 0, ry: 0 },
    { id: "b-wall-v-top-1",     label: "", type: "rect", selectable: false, x: 300, y: 30,  w: 4,   h: 344, rx: 0, ry: 0 },
    { id: "b-wall-v-top-2",     label: "", type: "rect", selectable: false, x: 520, y: 30,  w: 4,   h: 344, rx: 0, ry: 0 },
    { id: "b-wall-v-top-3",     label: "", type: "rect", selectable: false, x: 670, y: 30,  w: 4,   h: 344, rx: 0, ry: 0 },
    { id: "b-wall-v-bot-1",     label: "", type: "rect", selectable: false, x: 300, y: 444, w: 4,   h: 286, rx: 0, ry: 0 },
    { id: "b-wall-v-bot-2",     label: "", type: "rect", selectable: false, x: 610, y: 444, w: 4,   h: 286, rx: 0, ry: 0 },
    { id: "b-right-top-corridor", label: "", type: "rect", selectable: false, x: 674, y: 30, w: 286, h: 340, rx: 0, ry: 0 },

    // ── NAVIGABLE ROOMS — TOP ROW ────────────────────────────────────
    { id: "b-computer-centre",  label: "COMPUTER\nCENTRE\nAL-04",      type: "rect", selectable: true, x: 40,  y: 30,  w: 260, h: 340, rx: 0, ry: 0 },
    { id: "b-system-it-support",label: "SYSTEM &\nIT SUPPORT\nAL-05",  type: "rect", selectable: true, x: 304, y: 30,  w: 216, h: 340, rx: 0, ry: 0 },
    { id: "b-staircase",        label: "STAIR\nCASE",                  type: "rect", selectable: true, x: 524, y: 30,  w: 146, h: 340, rx: 0, ry: 0 },

    // ── PASSAGE ──────────────────────────────────────────────────────
    { id: "b-passage",          label: "PASSAGE",                      type: "rect", selectable: true, x: 40,  y: 374, w: 920, h: 66,  rx: 0, ry: 0 },
    { id: "b-entry",            label: "ENTRY",                        type: "circle", selectable: true, cx: 84, cy: 407, r: 16 },

    // ── NAVIGABLE ROOMS — BOTTOM ROW ─────────────────────────────────
    { id: "b-scrutiny-centre",        label: "SCRUTINY\nCENTRE\nAL-02",         type: "rect", selectable: true, x: 40,  y: 444, w: 260, h: 286, rx: 0, ry: 0 },
    { id: "b-digital-electronics-lab",label: "DIGITAL\nELECTRONICS\nLAB\nAL-03",type: "rect", selectable: true, x: 304, y: 444, w: 306, h: 286, rx: 0, ry: 0 },
    { id: "b-pcb-design-lab",         label: "PCB\nDESIGN LAB\nAL-01",          type: "rect", selectable: true, x: 614, y: 444, w: 346, h: 286, rx: 0, ry: 0 },
  ],

  edges: [
    { id: "b-e-entry-passage", from: "b-entry", to: "b-passage",
      points: [[84,407],[120,407]] },

    // TOP ROW → PASSAGE
    { id: "b-e-computer-passage", from: "b-computer-centre",   to: "b-passage",
      points: [[170,370],[170,374],[170,407]] },
    { id: "b-e-system-passage",   from: "b-system-it-support", to: "b-passage",
      points: [[412,370],[412,407]] },
    { id: "b-e-stairs-passage",   from: "b-staircase",         to: "b-passage",
      points: [[597,370],[597,407]] },

    // PASSAGE → BOTTOM ROW
    { id: "b-e-passage-scrutiny", from: "b-passage", to: "b-scrutiny-centre",
      points: [[170,407],[170,440],[170,587]] },
    { id: "b-e-passage-digital",  from: "b-passage", to: "b-digital-electronics-lab",
      points: [[457,407],[457,440],[457,587]] },
    { id: "b-e-passage-pcb",      from: "b-passage", to: "b-pcb-design-lab",
      points: [[787,407],[787,440],[787,587]] },

    // LATERAL THROUGH PASSAGE
    { id: "b-e-pass-left-mid",  from: "b-scrutiny-centre",         to: "b-digital-electronics-lab",
      points: [[170,407],[457,407]] },
    { id: "b-e-pass-mid-right", from: "b-digital-electronics-lab", to: "b-pcb-design-lab",
      points: [[457,407],[787,407]] },
    { id: "b-e-pass-comp-sys",  from: "b-computer-centre",         to: "b-system-it-support",
      points: [[170,407],[412,407]] },
    { id: "b-e-pass-sys-stairs",from: "b-system-it-support",       to: "b-staircase",
      points: [[412,407],[597,407]] },

    // CROSS CONNECTIONS (same column, through passage)
    { id: "b-e-computer-scrutiny", from: "b-computer-centre",   to: "b-scrutiny-centre",
      points: [[170,370],[170,440]] },
    { id: "b-e-system-digital",    from: "b-system-it-support", to: "b-digital-electronics-lab",
      points: [[412,370],[412,440]] },
    { id: "b-e-stairs-pcb",        from: "b-staircase",         to: "b-pcb-design-lab",
      points: [[597,370],[597,440]] },
  ],
};
