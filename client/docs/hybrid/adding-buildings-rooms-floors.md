# Adding Buildings, Rooms, and Floors

Everything is data-driven. You never touch the orchestrator, the state machine, or any UI component. The only files you edit are:

1. `src/data/buildingRegistry.js` — to register buildings, floors, and rooms
2. `src/indoor/data/` — to add a real floor plan layout file

---

## Case 1: Add a New Building (with dummy floor plan)

If you don't have a real floor plan yet, you can reuse the Admin Block or Library layout as a placeholder. The user will see a working floor plan with placeholder room names.

**Edit `src/data/buildingRegistry.js`:**

Add a new entry to the `BUILDINGS` array. Use any existing layout as `getLayoutJson`:

```js
// At the top, import is already there:
// import { adminBuildingData } from "../indoor/data/admin_building.js";

{
  id: "ENGINEERING",                         // unique key — used everywhere in code
  label: "Engineering Block",                // full name shown in UI
  shortLabel: "Eng Block",                   // used in short directions
  totalFloors: 4,                            // how many floors this building has
  entryNodeId: "reception",                  // nodeId of the front door room on F1
  stairNodeId: "passage-vertical",           // nodeId of the staircase room
  getLayoutJson: (_floor) => adminBuildingData,  // dummy: reuse Admin Block layout
  getRooms: (floor) => [
    { nodeId: "principal-cabin",    label: "HOD Room" },
    { nodeId: "reception",          label: "Reception" },
    { nodeId: "training-placement", label: `Lab ${floor}01` },
    { nodeId: "register-office",    label: `Classroom ${floor}02` },
    { nodeId: "passage-vertical",   label: "Corridor" },
    { nodeId: "maintenance-room",   label: "Server Room" },
    { nodeId: "mens-washroom",      label: "Men's Washroom" },
    { nodeId: "womens-washroom",    label: "Women's Washroom" },
  ],
},
```

That's it. The building now appears in the location picker, and the planner handles routing to/from it automatically.

**Important rules for dummy buildings:**
- `entryNodeId` must be a nodeId that exists in the layout you're reusing (check the layout file's `nodes` array)
- `stairNodeId` must also exist in that same layout
- All nodeIds in `getRooms()` must exist in the layout — otherwise the floor plan won't render those rooms

For `adminBuildingData`, valid nodeIds are:
```
principal-cabin, reception, training-placement, passage-vertical,
register-office, maintenance-room, mens-washroom, womens-washroom
```

For `libraryLayoutJson`, valid nodeIds are:
```
top-reading-area, enquiry-table, central-library,
passage, staircase, book-shelf
```

---

## Case 2: Add Floors to an Existing Building

Currently Admin Block and Library have `totalFloors: 1`. Hostel and SIRTC have `totalFloors: 3`.

To increase floors on any building, change `totalFloors` and update `getRooms()` to return different rooms per floor:

```js
{
  id: "HOSTEL",
  label: "Hostel",
  shortLabel: "Hostel",
  totalFloors: 5,                            // was 3, now 5
  entryNodeId: "central-library",
  stairNodeId: "staircase",
  getLayoutJson: (_floor) => libraryLayoutJson,
  getRooms: (floor) => {
    // Floor 1 — ground floor rooms
    if (floor === 1) return [
      { nodeId: "central-library",  label: "Warden Office" },
      { nodeId: "top-reading-area", label: "Common Room" },
      { nodeId: "enquiry-table",    label: "Visitor Lounge" },
      { nodeId: "staircase",        label: "Staircase" },
      { nodeId: "passage",          label: "Corridor" },
    ];
    // Floors 2–5 — residential rooms
    return [
      { nodeId: "top-reading-area", label: `Room ${floor}01` },
      { nodeId: "enquiry-table",    label: `Room ${floor}02` },
      { nodeId: "central-library",  label: `Room ${floor}03` },
      { nodeId: "staircase",        label: "Staircase" },
      { nodeId: "passage",          label: "Corridor" },
    ];
  },
},
```

The floor selector in the UI automatically shows floors 1 through `totalFloors`. No other change needed.

---

## Case 3: Add a Real Floor Plan for a New Building

When you have an actual floor plan image and want to build real layout data for it.

### Step 1 — Create the layout data file

Create `src/indoor/data/engineering_block.js`. Follow the same structure as `admin_building.js`:

```js
export const engineeringBlockF1 = {
  canvas: { width: 1200, height: 800 },   // match your drawing canvas size

  nodes: [
    // Each node is a room or area drawn on the floor plan
    {
      id: "eng-reception",          // unique within this layout
      label: "Reception",
      type: "rect",                 // "rect", "polygon", or "circle"
      selectable: true,             // true = user can navigate to this room
      x: 20,   y: 20,              // top-left corner of the rect
      w: 200,  h: 120,             // width and height
    },
    {
      id: "eng-lab-101",
      label: "Lab 101",
      type: "rect",
      selectable: true,
      x: 250, y: 20, w: 300, h: 180,
    },
    {
      id: "eng-staircase",
      label: "Staircase",
      type: "rect",
      selectable: true,
      x: 600, y: 20, w: 120, h: 180,
    },
    // ... more rooms
  ],

  edges: [
    // Edges define which rooms are connected (navigation paths)
    {
      id: "e-reception-lab101",
      from: "eng-reception",        // must match a node id above
      to:   "eng-lab-101",
      weight: 250,                  // approximate pixel distance between centers
      points: [                     // waypoints the path line follows
        [220, 80],                  // exit right wall of reception
        [250, 80],                  // enter left wall of lab
      ],
    },
    {
      id: "e-lab101-staircase",
      from: "eng-lab-101",
      to:   "eng-staircase",
      weight: 180,
      points: [
        [550, 110],
        [600, 110],
      ],
    },
  ],
};
```

### Step 2 — Import it in buildingRegistry.js

```js
// At the top of buildingRegistry.js, add:
import { engineeringBlockF1 } from "../indoor/data/engineering_block.js";

// If you have multiple floors, import each:
// import { engineeringBlockF2 } from "../indoor/data/engineering_block.js";
```

### Step 3 — Register the building

```js
{
  id: "ENGINEERING",
  label: "Engineering Block",
  shortLabel: "Eng Block",
  totalFloors: 3,
  entryNodeId: "eng-reception",       // must match a node id in your layout
  stairNodeId: "eng-staircase",       // must match a node id in your layout
  getLayoutJson: (floor) => {
    // Return different layout data per floor
    if (floor === 1) return engineeringBlockF1;
    if (floor === 2) return engineeringBlockF2;
    return engineeringBlockF1;        // fallback for floor 3 (dummy)
  },
  getRooms: (floor) => {
    if (floor === 1) return [
      { nodeId: "eng-reception",  label: "Reception" },
      { nodeId: "eng-lab-101",    label: "Lab 101" },
      { nodeId: "eng-staircase",  label: "Staircase" },
    ];
    if (floor === 2) return [
      // rooms for floor 2 — nodeIds must exist in engineeringBlockF2
      { nodeId: "eng-f2-room-201", label: "Room 201" },
      { nodeId: "eng-staircase",   label: "Staircase" },
    ];
    return [];
  },
},
```

### Step 4 — Done

No other files need to change. The system picks up the new building automatically.

---

## Node ID Rules (Critical)

The `nodeId` in `getRooms()` and the `id` in the layout's `nodes[]` array **must match exactly**. If they don't:

- The room will still appear in the picker
- The floor plan will not highlight that room
- The instruction bar will show the raw nodeId string instead of a label

Example mismatch that causes a bug:
```js
// In layout file:
{ id: "eng-lab-101", ... }

// In buildingRegistry.js (WRONG — different string):
{ nodeId: "eng_lab_101", label: "Lab 101" }
```

Always copy the `id` value from the layout file directly into `nodeId` in the registry.

---

## Entry Node and Stair Node Rules

The `entryNodeId` and `stairNodeId` are used by the journey planner as **junction points** — the glue between legs.

| Property | What it must be | Used when |
|---|---|---|
| `entryNodeId` | The room closest to the main entrance, on Floor 1 | Cross-building routes: planner navigates to/from this node when entering or exiting |
| `stairNodeId` | The staircase room shared across all floors | Multi-floor routes: planner routes to this node before floor changes |

Both must exist in the layout returned by `getLayoutJson()`. Both must also appear in the `getRooms()` list for each floor that uses them.

---

## Quick Checklist for Adding a New Building

- [ ] Add entry to `BUILDINGS` array in `buildingRegistry.js`
- [ ] Set a unique `id` (all caps, no spaces, e.g. `"SCIENCE_BLOCK"`)
- [ ] Set `totalFloors` to the correct number
- [ ] Pick an `entryNodeId` that exists in the Floor 1 layout
- [ ] Pick a `stairNodeId` that exists in all floor layouts
- [ ] Make sure every `nodeId` in `getRooms()` exists in the matching layout's `nodes[]`
- [ ] If using a real floor plan: create the layout data file in `src/indoor/data/`
- [ ] If using dummy data: set `getLayoutJson` to return an existing layout

---

## Example: Full Working Registration (Science Block, 3 floors, dummy data)

```js
// No new imports needed — reusing adminBuildingData already imported

{
  id: "SCIENCE",
  label: "Science Block",
  shortLabel: "Science",
  totalFloors: 3,
  entryNodeId: "reception",
  stairNodeId: "passage-vertical",
  getLayoutJson: (_floor) => adminBuildingData,
  getRooms: (floor) => [
    { nodeId: "reception",          label: "Reception" },
    { nodeId: "principal-cabin",    label: floor === 1 ? "HOD Office" : `Faculty Room F${floor}` },
    { nodeId: "training-placement", label: `Physics Lab (F${floor})` },
    { nodeId: "register-office",    label: `Chemistry Lab (F${floor})` },
    { nodeId: "maintenance-room",   label: "Store Room" },
    { nodeId: "passage-vertical",   label: "Corridor / Staircase" },
    { nodeId: "mens-washroom",      label: "Men's Washroom" },
    { nodeId: "womens-washroom",    label: "Women's Washroom" },
  ],
},
```

After adding this, the Science Block appears in the picker. A user can navigate from SIRTC/F2/Seminar Hall to Science/F3/Chemistry Lab and the system automatically generates a 9-step route without any other changes.
