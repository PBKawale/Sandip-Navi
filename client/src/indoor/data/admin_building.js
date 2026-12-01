/**
 * polygon_points.js
 *
 * Exact floor plan layout derived from the uploaded image.
 *
 * ┌──────────────────────────────────────────────────────────────┐
 * │  Rooms present in this floor plan:                           │
 * │  • Principal Cabin   — 6-sided L-shaped polygon (left side)  │
 * │  • Door Arc          — Decorative entrance arc (top-left)    │
 * │  • Reception         — Rect (inside main passage)            │
 * │  • Staircase         — Rect (centre, cross-hatched)          │
 * │  • Training & Placement Cell  ADG-7  (top-right)             │
 * │  • Vertical Passage  — Corridor between stair & reg. office  │
 * │  • Register Office   ADG-6  (right side)                     │
 * │  • Maintenance Room  ADG-10 (bottom-centre)                  │
 * │  • Men's Washroom    ADG-9  (bottom-centre)                  │
 * │  • Women's Washroom  ADG-8  (bottom-centre)                  │
 * └──────────────────────────────────────────────────────────────┘
 *
 * Canvas  : 1200 × 750  (pixels)
 * Origin  : (0, 0) = top-left corner
 * X       : increases to the right
 * Y       : increases downward
 *
 * Image source dimensions : 848 × 528 px
 * Scale factors applied   : sx = 1200/848 ≈ 1.415 | sy = 750/528 ≈ 1.420
 *
 * ─────────────────────────────────────────────────────────────
 *  HOW THE PRINCIPAL CABIN POLYGON WAS DERIVED
 * ─────────────────────────────────────────────────────────────
 *
 *   Image pixel coords of the 6 vertices (image → canvas):
 *
 *   vertex  image (x, y)    canvas (x, y)    description
 *   ──────  ─────────────  ───────────────  ─────────────────────────
 *      1     ( 5,   5)  →  (  7,   7)       top-left of narrow section
 *      2     (55,   5)  →  ( 78,   7)       top-right of narrow section
 *      3     (55, 195)  →  ( 78, 277)       inner step corner (L-bend)
 *      4     (195, 195) →  (276, 277)       top-right of main body
 *      5     (195, 523) →  (276, 743)       bottom-right of main body
 *      6     ( 5,  523) →  (  7, 743)       bottom-left
 *
 * ─────────────────────────────────────────────────────────────
 *  HOW THE DOOR ARC WAS DERIVED
 * ─────────────────────────────────────────────────────────────
 *
 *   The large curved line at top-left is a door/entrance swing arc.
 *
 *   Known arc endpoints in the image:
 *     P1  (left end)  : (  5, 185) image → (  7, 263) canvas
 *     P2  (top end)   : (350,   5) image → (495,   7) canvas
 *
 *   Perpendicular bisector method to find centre:
 *     Chord midpoint  : (177.5, 95) image → (251, 135) canvas
 *     Perpendicular direction to chord (345, -190): rotate 90° → (190, 345)
 *     Solving for equal radii from both endpoints:
 *       Center (image) ≈ (234, 204)  →  canvas ≈ (331, 290)
 *       Radius (image) ≈ 230         →  canvas ≈ 326
 *
 *   Angles at each endpoint (measured from centre):
 *     Angle to P1 = atan2(263-290, 7-331) = atan2(-27, -324) ≈ 185°
 *     Angle to P2 = atan2(7-290, 495-331) = atan2(-283, 164) ≈ 300°
 *
 *   Arc is drawn clockwise from 185° to 300° (115° sweep).
 */

// ─────────────────────────────────────────────────────────────
//  MAIN EXPORT
// ─────────────────────────────────────────────────────────────

const adminBuildingData = {

  // ── Canvas ───────────────────────────────────────────────────
  canvas: {
    width:  1200,
    height:  750,
  },

  // ── Nodes (rooms + decorative elements) ──────────────────────
  nodes: [

    // ════════════════════════════════════════════════════════════
    //  PRINCIPAL CABIN  —  6-sided L-shaped polygon
    // ════════════════════════════════════════════════════════════
    //
    //   Shape (top view, not to scale):
    //
    //   (7,7)────────(78,7)
    //     │                │ ← narrow section (top)
    //     │           (78,277)──────────(276,277)
    //     │                              │ ← main body (bottom)
    //     │                         (276,743)
    //   (7,743)──────────────────────────┘
    //
    {
      id:    "principal-cabin",
      label: "PRINCIPAL\nCABIN",
      type:  "polygon",
      selectable: true,
      points: [
        [ 10,   300],   // vertex 1 — top-left  of narrow section
        [ 150,   300],   // vertex 2 — top-right of narrow section
        [ 156, 300],   // vertex 3 — inner L-bend (step corner)
        [156, 600],   // vertex 4 — top-right  of main body
        [476, 600],
        [476, 720],   // vertex 5 — bottom-right of main body
        [ 10, 720],   // vertex 6 — bottom-left
      ],
    },

    // ════════════════════════════════════════════════════════════
    //  DOOR ARC  —  decorative entrance swing arc (top-left area)
    // ════════════════════════════════════════════════════════════
    //  Clockwise from 185° to 300° (115° sweep).
    //  Endpoints (canvas): (7, 263)  →  (495, 7)
    //
   
    // ════════════════════════════════════════════════════════════
    //  RECEPTION DESK  —  small rect inside main passage
    // ════════════════════════════════════════════════════════════
    //  Image: (265,340) → (370,400)   Canvas scale: ×1.415 / ×1.420
    //
    {
      id:    "reception",
      label: "RECEPTION",
      type:  "rect",
      selectable: true,
      x: 195,
      y: 400,
      w: 149,
      h:  85,
    },

  

    // ════════════════════════════════════════════════════════════
    //  TRAINING & PLACEMENT CELL  (ADG-7)  —  top-right rect
    // ════════════════════════════════════════════════════════════
    //  Image: (575,5) → (843,160)
    //
    {
      id:    "training-placement",
      label: "TRAINING &\nPLACEMENT CELL\nADG-7",
      type:  "rect",
      selectable: true,
      x:  814,
      y:    7,
      w:  379,
      h:  220,
    },

    // ════════════════════════════════════════════════════════════
    //  VERTICAL PASSAGE  —  corridor between staircase & reg. office
    // ════════════════════════════════════════════════════════════
    //  Image: (575,160) → (690,430)   (labelled "PASSAGE" vertically)
    //
    {
      id:         "passage-vertical",
      label:      "PASSAGE",
      type:       "rect",
      selectable: true,
      x:  790,
      y:  240,
      w:  163,
      h:  354,
    },

    // ════════════════════════════════════════════════════════════
    //  REGISTER OFFICE  (ADG-6)  —  right-side rect
    // ════════════════════════════════════════════════════════════
    //  Image: (690,160) → (843,430)
    //
    {
      id:    "register-office",
      label: "REGISTER\nOFFICE\nADG-6",
      type:  "rect",
      selectable: true,
      x:  977,
      y:  227,
      w:  216,
      h:  384,
    },

    // ════════════════════════════════════════════════════════════
    //  MAINTENANCE ROOM  (ADG-10)  —  bottom, leftmost of three
    // ════════════════════════════════════════════════════════════
    //  Image: (460,430) → (537,523)
    //
    {
      id:    "maintenance-room",
      label: "MAINTENANCE\nROOM\nADG-10",
      type:  "rect",
      selectable: true,
      x:  751,
      y:  611,
      w:  109,
      h:  132,
    },

    // ════════════════════════════════════════════════════════════
    //  MEN'S WASHROOM  (ADG-9)  —  bottom, centre
    // ════════════════════════════════════════════════════════════
    //  Image: (537,430) → (612,523)
    //
    {
      id:    "mens-washroom",
      label: "MEN'S\nWASHROOM\nADG-9",
      type:  "rect",
      selectable: true,
      x:  880,
      y:  611,
      w:  107,
      h:  132,
    },

    // ════════════════════════════════════════════════════════════
    //  WOMEN'S WASHROOM  (ADG-8)  —  bottom, rightmost of three
    // ════════════════════════════════════════════════════════════
    //  Image: (612,430) → (687,523)
    //
    {
      id:    "womens-washroom",
      label: "WOMEN'S\nWASHROOM\nADG-8",
      type:  "rect",
      selectable: true,
      x:  1007,
      y:  611,
      w:  107,
      h:  132,
    },

  ],

  // ── Edges (navigation connections) ───────────────────────────
  // weight = Euclidean distance between room centres (canvas px)
  edges: [

    // Principal Cabin ↔ Reception  (main horizontal passage)
    {
      id:   "e-cabin-reception",
      from: "principal-cabin",
      to:   "reception",
      weight: 192,
      points: [
        [196, 440],   // right wall of principal cabin @ reception height
        [158, 440],   // left wall of reception
      ],
    },

    // Reception ↔ Staircase  (across passage)
    {
      id:   "starecase-reception",
      from: "passage-vertical",
      to:   "reception",
      weight: 192,
      points: [
        [345, 441],   // right wall of principal cabin @ reception height
        [787, 440]   // left wall of reception
      ],
    },

  
    // passage-vertical to 3 rooms
    //passage-vertical to maintainance room
     {
      id:   "passage-maintainance",
      from: "passage-vertical",
      to:   "maintenance-room",
      weight: 740,
      points: [
      ],
    },
    {
      id:   "passage-mens",
      from: "passage-vertical",
      to:   "mens-washroom",
      weight: 740,
      points: [
      ],
    },
     {
      id:   "passage-womens",
      from: "passage-vertical",
      to:   "womens-washroom",
      weight: 740,
      points: [
      ],
    },

    // Staircase ↔ Training & Placement  (upward through top corridor)
    {
      id:   "e-stair-training",
      from: "passage-vertical",
      to:   "training-placement",
      weight: 270,
      points: [
        [892, 229],
        [892, 229]
      ],
    },

    

  

    // Staircase ↔ Register Office  (through vertical passage)
    {
      id:   "e-stair-register",
      from: "passage-vertical",
      to:   "register-office",
      weight: 326,
      points: [
        [952, 443],   // right wall of staircase
        [977, 444],   // left wall of register office
      ],
    },
  ],

};

// ─────────────────────────────────────────────────────────────
//  EXPORTS
// ─────────────────────────────────────────────────────────────

export default adminBuildingData;

export { adminBuildingData };

// ─────────────────────────────────────────────────────────────
//  ROOM SUMMARY  (reference)
// ─────────────────────────────────────────────────────────────
//
//  id                    type     canvas rect / polygon vertices
//  ────────────────────  ───────  ──────────────────────────────────────────
//  principal-cabin       polygon  [7,7][78,7][78,277][276,277][276,743][7,743]
//  door-arc              arc      cx=331 cy=290 r=326 from=185° to=300°
//  reception             rect     x=375  y=483  w=149  h=85
//  staircase             rect     x=651  y=277  w=163  h=334
//  training-placement    rect     x=814  y=7    w=379  h=220
//  passage-vertical      rect     x=814  y=227  w=163  h=384  (non-selectable)
//  register-office       rect     x=977  y=227  w=216  h=384
//  maintenance-room      rect     x=651  y=611  w=109  h=132
//  mens-washroom         rect     x=760  y=611  w=107  h=132
//  womens-washroom       rect     x=867  y=611  w=107  h=132
//