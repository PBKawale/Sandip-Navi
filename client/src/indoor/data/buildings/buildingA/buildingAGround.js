export const buildingAGround = {
  canvas: { width: 1200, height: 750 },

  nodes: [
    // ── LEFT SIDE CLASSROOMS ─────────────────────────────────────────
    { id: "g-cr-1",  label: "CLASS ROOM\nCR-1",  type: "rect", selectable: true, x: 20,  y: 80,  w: 300, h: 200 },
    { id: "g-cr-2",  label: "CLASS ROOM\nCR-2",  type: "rect", selectable: true, x: 320, y: 80,  w: 300, h: 200 },
    { id: "g-cr-9",  label: "CLASS ROOM\nCR-9",  type: "rect", selectable: true, x: 20,  y: 420, w: 300, h: 240 },
    { id: "g-cr-10", label: "CLASS ROOM\nCR-10", type: "rect", selectable: true, x: 320, y: 420, w: 300, h: 240 },

    // ── STAIRCASE ────────────────────────────────────────────────────
    { id: "g-staircase", label: "STAIRCASE", type: "rect", selectable: true, x: 620, y: 80, w: 120, h: 200 },

    // ── CENTRAL PASSAGE ──────────────────────────────────────────────
    { id: "g-passage", label: "PASSAGE", type: "rect", selectable: true, x: 0, y: 300, w: 1200, h: 100 },

    // ── RIGHT SIDE ───────────────────────────────────────────────────
    { id: "g-exam-control", label: "EXAM\nCONTROL ROOM\nAG-2", type: "rect", selectable: true, x: 740,  y: 140, w: 220, h: 140 },
    { id: "g-toilet-1",     label: "TOILET\nAG-3",             type: "rect", selectable: true, x: 740,  y: 80,  w: 100, h: 100 },
    { id: "g-toilet-2",     label: "TOILET\nAG-4",             type: "rect", selectable: true, x: 840,  y: 80,  w: 100, h: 100 },
    { id: "g-staff-room",   label: "STAFF ROOM\nFE\nAG-1",     type: "rect", selectable: true, x: 960,  y: 80,  w: 220, h: 200 },
    { id: "g-ug-tutorial",  label: "UG TUTORIAL\nROOM\nAG-5",  type: "rect", selectable: true, x: 960,  y: 420, w: 220, h: 150 },
    { id: "g-dept-office",  label: "DEPARTMENT\nOFFICE\nAG-6A",type: "rect", selectable: true, x: 960,  y: 580, w: 110, h: 100 },
    { id: "g-hod",          label: "HOD\nESH\nAG-6",           type: "rect", selectable: true, x: 1070, y: 580, w: 110, h: 100 },
  ],

  edges: [
    { id: "g-cr1-pass",  from: "g-cr-1",  to: "g-passage" },
    { id: "g-cr2-pass",  from: "g-cr-2",  to: "g-passage" },
    { id: "g-cr9-pass",  from: "g-cr-9",  to: "g-passage" },
    { id: "g-cr10-pass", from: "g-cr-10", to: "g-passage" },

    { id: "g-stair-pass", from: "g-staircase", to: "g-passage" },

    { id: "g-exam-pass",  from: "g-exam-control", to: "g-passage" },
    { id: "g-staff-pass", from: "g-staff-room",   to: "g-passage" },
    { id: "g-ug-pass",    from: "g-ug-tutorial",  to: "g-passage" },

    { id: "g-exam-toilet1",     from: "g-exam-control", to: "g-toilet-1" },
    { id: "g-toilet1-toilet2",  from: "g-toilet-1",     to: "g-toilet-2" },

    { id: "g-ug-dept",  from: "g-ug-tutorial", to: "g-dept-office" },
    { id: "g-dept-hod", from: "g-dept-office",  to: "g-hod" },
  ],
};

export default buildingAGround;