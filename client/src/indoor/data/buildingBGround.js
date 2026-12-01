export const buildinBGround = {
  canvas: { width: 1200, height: 750 },

  nodes: [
    { id: "bg-3", label: "CLASS ROOM\nBG-3", type: "rect", selectable: true, x: 20, y: 60, w: 250, h: 250 },
    { id: "bg-4", label: "UG COMM LAB\nBG-4", type: "rect", selectable: true, x: 270, y: 60, w: 250, h: 250 },
    { id: "bg-5", label: "GIRLS COMMON\nBG-5", type: "rect", selectable: true, x: 520, y: 60, w: 200, h: 250 },

    { id: "bg-6", label: "PG LAB-1\nBG-6", type: "rect", selectable: true, x: 900, y: 60, w: 280, h: 250 },

    { id: "bg-2", label: "CLASS ROOM\nBG-2", type: "rect", selectable: true, x: 20, y: 400, w: 250, h: 260 },
    { id: "bg-1", label: "PG CLASS\nBG-1", type: "rect", selectable: true, x: 270, y: 400, w: 250, h: 260 },

    { id: "stair", label: "STAIRCASE", type: "rect", selectable: true, x: 520, y: 380, w: 200, h: 300 },

    { id: "bg-11", label: "WAITING\nBG-11", type: "rect", selectable: true, x: 740, y: 400, w: 150, h: 150 },
    { id: "bg-12", label: "DEPT OFFICE\nBG-12", type: "rect", selectable: true, x: 890, y: 400, w: 200, h: 150 },
    { id: "bg-7", label: "STAFF ROOM\nBG-7", type: "rect", selectable: true, x: 1090, y: 400, w: 100, h: 260 },

    { id: "bg-10", label: "PANTRY\nBG-10", type: "rect", selectable: true, x: 890, y: 550, w: 100, h: 110 },
    { id: "bg-9", label: "TOILET\nBG-9", type: "rect", selectable: true, x: 990, y: 550, w: 100, h: 110 },
    { id: "bg-8", label: "TOILET\nBG-8", type: "rect", selectable: true, x: 1090, y: 550, w: 100, h: 110 },

    { id: "passage", label: "PASSAGE", type: "rect", selectable: true, x: 0, y: 300, w: 1200, h: 100 },
  ],

  edges: [
    { id: "bg3-pass", from: "bg-3", to: "passage" },
    { id: "bg4-pass", from: "bg-4", to: "passage" },
    { id: "bg5-pass", from: "bg-5", to: "passage" },
    { id: "bg6-pass", from: "bg-6", to: "passage" },
    { id: "bg2-pass", from: "bg-2", to: "passage" },
    { id: "bg1-pass", from: "bg-1", to: "passage" },
    { id: "stair-pass", from: "stair", to: "passage" },
    { id: "bg12-pass", from: "bg-12", to: "passage" },
    { id: "bg7-pass", from: "bg-7", to: "passage" },
  ],
};

export default buildinBGround;