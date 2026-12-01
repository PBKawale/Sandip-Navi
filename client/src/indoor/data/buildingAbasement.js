// ============================================================
//  AL Building — Floor Plan Layout Data
//  Canvas: 1000 × 750
//
//  Room Codes (red labels in plan):
//    AL-01 → PCB Design Lab         (bottom-right)
//    AL-02 → Scrutiny Centre        (bottom-left)
//    AL-03 → Digital Electronics Lab(bottom-middle)
//    AL-04 → Computer Centre        (top-left)
//    AL-05 → System & IT Support    (top-middle)
//
//  Structure (top → bottom, left → right):
//  ┌────────────────┬──────────────────┬──────────────┬────────────┐
//  │ COMPUTER       │  SYSTEM &        │  STAIRCASE   │            │
//  │ CENTRE (AL-04) │  IT SUPPORT      │  (AL-STAIRS) │  (corridor)│
//  │                │  (AL-05)         │              │            │
//  ├────────────────┴──────────────────┴──────────────┴────────────┤
//  │                 ← PASSAGE (main corridor)                     │
//  ├────────────────┬──────────────────────────────┬───────────────┤
//  │ SCRUTINY       │  DIGITAL ELECTRONICS LAB     │  PCB          │
//  │ CENTRE (AL-02) │  (AL-03)                     │  DESIGN LAB   │
//  │                │                              │  (AL-01)      │
//  └────────────────┴──────────────────────────────┴───────────────┘
// ============================================================

export const buildingAbasement = {
  canvas: { width: 1000, height: 750 },

  nodes: [
    // ── OUTER BUILDING BOUNDARY (decoration) ────────────────────────
    {
      id:         "outer-wall",
      label:      "",
      type:       "rect",
      selectable: false,
      x: 40, y: 30, w: 920, h: 700,
      rx: 0, ry: 0,
    },

    // ── PASSAGE DIVIDER LINE — horizontal wall between top & bottom ──
    // (drawn as thin decorative rect representing the wall)
    {
      id:         "wall-h-top",
      label:      "",
      type:       "rect",
      selectable: false,
      x: 40, y: 370, w: 920, h: 4,
      rx: 0, ry: 0,
    },
    {
      id:         "wall-h-bottom",
      label:      "",
      type:       "rect",
      selectable: false,
      x: 40, y: 440, w: 920, h: 4,
      rx: 0, ry: 0,
    },

    // ── VERTICAL DIVIDERS — top row ─────────────────────────────────
    // Between Computer Centre and System & IT Support
    {
      id:         "wall-v-top-1",
      label:      "",
      type:       "rect",
      selectable: false,
      x: 300, y: 30, w: 4, h: 344,
      rx: 0, ry: 0,
    },
    // Between System & IT Support and Staircase
    {
      id:         "wall-v-top-2",
      label:      "",
      type:       "rect",
      selectable: false,
      x: 520, y: 30, w: 4, h: 344,
      rx: 0, ry: 0,
    },
    // Between Staircase and right corridor
    {
      id:         "wall-v-top-3",
      label:      "",
      type:       "rect",
      selectable: false,
      x: 670, y: 30, w: 4, h: 344,
      rx: 0, ry: 0,
    },

    // ── VERTICAL DIVIDERS — bottom row ──────────────────────────────
    // Between Scrutiny Centre and Digital Electronics Lab
    {
      id:         "wall-v-bot-1",
      label:      "",
      type:       "rect",
      selectable: false,
      x: 300, y: 444, w: 4, h: 286,
      rx: 0, ry: 0,
    },
    // Between Digital Electronics Lab and PCB Design Lab
    {
      id:         "wall-v-bot-2",
      label:      "",
      type:       "rect",
      selectable: false,
      x: 610, y: 444, w: 4, h: 286,
      rx: 0, ry: 0,
    },

    // ── NAVIGABLE ROOMS — TOP ROW ────────────────────────────────────

    // AL-04 — Computer Centre (top-left)
    {
      id:         "computer-centre",
      label:      "COMPUTER\nCENTRE\nAL-04",
      type:       "rect",
      selectable: true,
      x: 40, y: 30, w: 260, h: 340,
      rx: 0, ry: 0,
    },

    // AL-05 — System & IT Support (top-middle)
    {
      id:         "system-it-support",
      label:      "SYSTEM &\nIT SUPPORT\nAL-05",
      type:       "rect",
      selectable: true,
      x: 304, y: 30, w: 216, h: 340,
      rx: 0, ry: 0,
    },

    // Staircase (top-right, navigable destination)
    {
      id:         "staircase",
      label:      "STAIR\nCASE",
      type:       "rect",
      selectable: true,
      x: 524, y: 30, w: 146, h: 340,
      rx: 0, ry: 0,
    },

    // Right top corridor / open area (unlabeled in plan)
    {
      id:         "right-top-corridor",
      label:      "",
      type:       "rect",
      selectable: false,
      x: 674, y: 30, w: 286, h: 340,
      rx: 0, ry: 0,
    },

    // ── PASSAGE — main horizontal corridor ──────────────────────────
    {
      id:         "passage",
      label:      "PASSAGE",
      type:       "rect",
      selectable: true,
      x: 40, y: 374, w: 920, h: 66,
      rx: 0, ry: 0,
    },

    // ── NAVIGABLE ROOMS — BOTTOM ROW ─────────────────────────────────

    // AL-02 — Scrutiny Centre (bottom-left)
    {
      id:         "scrutiny-centre",
      label:      "SCRUTINY\nCENTRE\nAL-02",
      type:       "rect",
      selectable: true,
      x: 40, y: 444, w: 260, h: 286,
      rx: 0, ry: 0,
    },

    // AL-03 — Digital Electronics Lab (bottom-middle)
    {
      id:         "digital-electronics-lab",
      label:      "DIGITAL\nELECTRONICS\nLAB\nAL-03",
      type:       "rect",
      selectable: true,
      x: 304, y: 444, w: 306, h: 286,
      rx: 0, ry: 0,
    },

    // AL-01 — PCB Design Lab (bottom-right)
    {
      id:         "pcb-design-lab",
      label:      "PCB\nDESIGN LAB\nAL-01",
      type:       "rect",
      selectable: true,
      x: 614, y: 444, w: 346, h: 286,
      rx: 0, ry: 0,
    },
  ],

  edges: [
    // ── TOP ROW → PASSAGE ──────────────────────────────────────────

    // Computer Centre → Passage (exits south through bottom wall)
    {
      id:   "e-computer-passage",
      from: "computer-centre",
      to:   "passage",
      points: [
        [170, 370],   // bottom centre of Computer Centre
        [170, 374],   // top edge of Passage
        [170, 407],   // centre of Passage
      ],
    },

    // System & IT Support → Passage (exits south)
    {
      id:   "e-system-passage",
      from: "system-it-support",
      to:   "passage",
      points: [
        [412, 370],   // bottom centre of System & IT Support
        [412, 407],   // centre of Passage
      ],
    },

    // Staircase → Passage (exits south through bottom wall)
    {
      id:   "e-stairs-passage",
      from: "staircase",
      to:   "passage",
      points: [
        [597, 370],   // bottom centre of Staircase
        [597, 407],   // centre of Passage
      ],
    },

    // ── PASSAGE → BOTTOM ROW ──────────────────────────────────────

    // Passage → Scrutiny Centre (exits south)
    {
      id:   "e-passage-scrutiny",
      from: "passage",
      to:   "scrutiny-centre",
      points: [
        [170, 407],   // centre of Passage above Scrutiny
        [170, 440],   // top edge of Scrutiny Centre
        [170, 587],   // centre of Scrutiny Centre
      ],
    },

    // Passage → Digital Electronics Lab (exits south)
    {
      id:   "e-passage-digital",
      from: "passage",
      to:   "digital-electronics-lab",
      points: [
        [457, 407],   // centre of Passage above Digital Lab
        [457, 440],   // top edge of Digital Electronics Lab
        [457, 587],   // centre of Digital Electronics Lab
      ],
    },

    // Passage → PCB Design Lab (exits south)
    {
      id:   "e-passage-pcb",
      from: "passage",
      to:   "pcb-design-lab",
      points: [
        [787, 407],   // centre of Passage above PCB Lab
        [787, 440],   // top edge of PCB Design Lab
        [787, 587],   // centre of PCB Design Lab
      ],
    },

    // ── LATERAL CONNECTIONS WITHIN PASSAGE ────────────────────────
    // (allow the pathfinder to traverse the passage horizontally)

    // Scrutiny side ↔ Digital Electronics side (through passage)
    {
      id:   "e-pass-left-mid",
      from: "scrutiny-centre",
      to:   "digital-electronics-lab",
      points: [
        [170, 407],   // passage point above Scrutiny
        [457, 407],   // passage point above Digital Lab
      ],
    },

    // Digital Electronics side ↔ PCB Lab side (through passage)
    {
      id:   "e-pass-mid-right",
      from: "digital-electronics-lab",
      to:   "pcb-design-lab",
      points: [
        [457, 407],   // passage point above Digital Lab
        [787, 407],   // passage point above PCB Lab
      ],
    },

    // Computer Centre ↔ System & IT Support (through passage or directly)
    {
      id:   "e-pass-comp-sys",
      from: "computer-centre",
      to:   "system-it-support",
      points: [
        [170, 407],   // passage point above Computer Centre
        [412, 407],   // passage point above System & IT Support
      ],
    },

    // System & IT Support ↔ Staircase (through passage)
    {
      id:   "e-pass-sys-stairs",
      from: "system-it-support",
      to:   "staircase",
      points: [
        [412, 407],   // passage point above System
        [597, 407],   // passage point above Staircase
      ],
    },

    // ── CROSS CONNECTIONS (top ↔ bottom, same column) ─────────────
    // These give the shortest path when crossing the passage vertically

    // Computer Centre ↔ Scrutiny Centre (same column, through passage)
    {
      id:   "e-computer-scrutiny",
      from: "computer-centre",
      to:   "scrutiny-centre",
      points: [
        [170, 370],
        [170, 440],
      ],
    },

    // System & IT Support ↔ Digital Electronics Lab (same column)
    {
      id:   "e-system-digital",
      from: "system-it-support",
      to:   "digital-electronics-lab",
      points: [
        [412, 370],
        [412, 440],
      ],
    },

    // Staircase ↔ PCB Design Lab (right-side column)
    {
      id:   "e-stairs-pcb",
      from: "staircase",
      to:   "pcb-design-lab",
      points: [
        [597, 370],
        [597, 440],
      ],
    },
  ],
};