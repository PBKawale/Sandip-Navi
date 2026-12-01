// ============================================================
//  Central Library (L-01) — Floor Plan Layout Data
//  Canvas: 1000 × 900
//
//  Structure (top → bottom, left → right):
//  ┌──────────────────────────────┬──────────────┐
//  │  TOP READING AREA (unnamed)  │              │
//  ├──────┬───────┬───────────────┤  BOOK SHELF  │
//  │ ROOM │ STAIR │ ENQUIRY TABLE │              │
//  ├──────┴───────┴───────────────┤              │
//  │  CENTRAL LIBRARY  (L-01)     ├──────────────┤
//  │      ┌──────────────┐        │  PASSAGE     │
//  │      │  STAIRCASE   │        │              │
//  │      └──────────────┘        │              │
//  └──────────────────────────────┴──────────────┘
// ============================================================

export const libraryLayoutJson = {
  canvas: { width: 1000, height: 900 },

  nodes: [
    // ── DECORATIONS (walls, non-navigable) ──────────────────

    // Outer building boundary
    {
      id:         "outer-wall",
      label:      "",
      type:       "rect",
      selectable: false,
      x: 20, y: 20, w: 760, h: 860,
      rx: 0, ry: 0,
    },

    // Small utility room (middle-left, between top room and central library)
    {
      id:         "small-room",
      label:      "",
      type:       "rect",
      selectable: false,
      x: 20, y: 265, w: 125, h: 125,
      rx: 0, ry: 0,
    },

    // Book Shelf strip (far right, top portion)
    {
      id:         "book-shelf",
      label:      "BOOK\nSHELF",
      type:       "rect",
      selectable: true,
      x: 670, y: 20, w: 110, h: 600,
      rx: 0, ry: 0,
    },

    // Staircase structure (architectural symbol inside Central Library)
    {
      id:         "staircase-symbol",
      label:      "",
      type:       "rect",
      selectable: false,
      x: 155, y: 545, w: 390, h: 320,
      rx: 0, ry: 0,
    },

    // ── NAVIGABLE ROOMS ─────────────────────────────────────

    // Top large reading / open area (unlabeled in plan)
    {
      id:         "top-reading-area",
      label:      "READING\nAREA",
      type:       "rect",
      selectable: true,
      x: 20, y: 20, w: 590, h: 245,
      rx: 0, ry: 0,
    },

    // Enquiry Table room (middle band, center-right)
    {
      id:         "enquiry-table",
      label:      "ENQUIRY\nTABLE",
      type:       "rect",
      selectable: true,
      x: 290, y: 265, w: 320, h: 125,
      rx: 0, ry: 0,
    },

    // Central Library — main floor (L-01)
    {
      id:         "central-library",
      label:      "CENTRAL\nLIBRARY\nL-01",
      type:       "rect",
      selectable: true,
      x: 20, y: 390, w: 590, h: 490,
      rx: 0, ry: 0,
    },

    // Passage — right-side corridor
    {
      id:         "passage",
      label:      "PASSAGE",
      type:       "rect",
      selectable: true,
      x: 610, y: 265, w: 60, h: 615,
      rx: 0, ry: 0,
    },

    // Staircase (navigable destination — the stair node)
    {
      id:         "staircase",
      label:      "STAIRS\n(UP/DN)",
      type:       "rect",
      selectable: true,
      x: 145, y: 265, w: 145, h: 125,
      rx: 0, ry: 0,
    },
  ],

  edges: [
    // ── Central Library → Enquiry Table (walk north through open zone) ──
    {
      id:   "e-lib-enquiry",
      from: "central-library",
      to:   "enquiry-table",
      points: [
        [380, 390],   // top edge of central library
        [380, 330],   // midpoint in open band
        [380, 265],   // bottom edge of enquiry table
      ],
    },

    // ── Enquiry Table → Top Reading Area (walk north) ──
    {
      id:   "e-enquiry-top",
      from: "enquiry-table",
      to:   "top-reading-area",
      points: [
        [450, 265],   // top of enquiry table
        [450, 245],   // into reading area
      ],
    },

    // ── Central Library → Passage (walk east via the right-pointing arrow) ──
    {
      id:   "e-lib-passage",
      from: "central-library",
      to:   "passage",
      points: [
        [610, 500],   // right wall of central library
        [640, 500],   // into passage
      ],
    },

    // ── Passage → Top Reading Area (north end of passage) ──
    {
      id:   "e-passage-top",
      from: "passage",
      to:   "top-reading-area",
      points: [
        [640, 265],   // top of passage
        [610, 265],   // enter via right edge of reading area
        [610, 245],
      ],
    },

    // ── Central Library → Staircase (up/down node, middle band) ──
    {
      id:   "e-lib-stairs",
      from: "central-library",
      to:   "staircase",
      points: [
        [218, 390],   // top wall of central library
        [218, 390],   // bottom wall of staircase node
      ],
    },

    // ── Staircase → Top Reading Area (via open corridor above) ──
    {
      id:   "e-stairs-top",
      from: "staircase",
      to:   "top-reading-area",
      points: [
        [218, 265],   // top of staircase node
        [218, 245],   // enter bottom of reading area
      ],
    },

    // ── Enquiry Table → Passage (connect right end of enquiry to passage) ──
    {
      id:   "e-enquiry-passage",
      from: "enquiry-table",
      to:   "passage",
      points: [
        [610, 327],   // right wall of enquiry table
        [640, 327],   // left wall of passage
      ],
    },
  ],
};