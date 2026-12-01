# Hybrid Navigation — How It Works Technically

## Overview

The hybrid navigation system connects two separate modules — **indoor navigation** (floor plans) and **outdoor navigation** (Leaflet map) — through a central orchestrator. The user picks a start and end location anywhere on campus; the system figures out all the steps in between and guides the user through them one at a time.

---

## The Three-Layer Architecture

```
┌─────────────────────────────────────────────────────┐
│              HybridNavigatorPage.jsx                 │  ← UI layer (renders whatever the orchestrator says)
└─────────────────┬───────────────────────────────────┘
                  │ uses
┌─────────────────▼───────────────────────────────────┐
│              useOrchestrator.js  (hook)              │  ← State machine layer
│  holds: state, legs[], legIndex, origin, destination │
└─────────────────┬───────────────────────────────────┘
                  │ calls
┌─────────────────▼───────────────────────────────────┐
│              journeyPlanner.js  (pure function)      │  ← Logic layer (no UI, no state)
│  input: origin + destination                         │
│  output: ordered array of legs                       │
└─────────────────────────────────────────────────────┘
```

Each layer has exactly one job. The planner never touches UI. The orchestrator never draws maps. The page never makes routing decisions.

---

## Step 1 — Building Registry (`src/data/buildingRegistry.js`)

Every building on campus is registered as a plain JavaScript object. This is the single source of truth for all building information.

```
BUILDINGS array
  └── each building has:
        id           — unique string key (e.g. "ADMIN", "LIBRARY")
        label        — full name shown to user
        shortLabel   — abbreviated name used in directions
        totalFloors  — how many floors the building has
        entryNodeId  — the node ID that represents the front door on Floor 1
        stairNodeId  — the node ID that represents the staircase
        getLayoutJson(floor) → returns the floor plan data object for that floor
        getRooms(floor)      → returns array of { nodeId, label } for that floor
```

The `nodeId` values in `getRooms()` must exactly match the `id` values inside the floor plan's `nodes` array (in `admin_building.js` or `library.js`). This is how the floor plan knows which room is which.

---

## Step 2 — Journey Planning (`src/utils/journeyPlanner.js`)

`planJourney(origin, destination)` is a **pure function** — no React, no state, no side effects. It takes two location objects and returns an array of **legs**.

### Input format

```js
origin      = { buildingId: "SIRTC",  floor: 2, nodeId: "training-placement" }
destination = { buildingId: "ADMIN",  floor: 1, nodeId: "principal-cabin" }
```

### Decision tree inside planJourney

```
Are origin and destination in the same building?
│
├── YES — Are they on the same floor?
│         ├── YES → 1 leg: INDOOR_NAVIGATE (direct walk)
│         └── NO  → 3 legs:
│                     INDOOR_NAVIGATE  (walk to staircase)
│                     FLOOR_TRANSITION (confirm floor change)
│                     INDOOR_NAVIGATE  (walk from staircase to destination)
│
└── NO  — Full cross-campus route (up to 9 legs):
            [optional] INDOOR_NAVIGATE  (origin floor → staircase, if not on F1)
            [optional] FLOOR_TRANSITION (go down to F1, if not on F1)
                       INDOOR_NAVIGATE  (F1 staircase → building exit)
                       BUILDING_EXIT    (confirm you've left the building)
                       OUTDOOR_WALK     (walk to destination building)
                       BUILDING_ENTRY   (confirm you've entered the building)
                       INDOOR_NAVIGATE  (building entry → staircase, if dest not on F1)
            [optional] FLOOR_TRANSITION (go up to destination floor, if not F1)
            [optional] INDOOR_NAVIGATE  (staircase → destination room, if not F1)
```

### The 5 leg types

| Type | Icon | What the user sees | What triggers "done" |
|---|---|---|---|
| `INDOOR_NAVIGATE` | 📍 | Floor plan + From→To bar | "I've reached the destination" button |
| `FLOOR_TRANSITION` | 🪜 | Confirmation card | "I'm on the correct floor" button |
| `BUILDING_EXIT` | 🚪 | Confirmation card | "I've exited the building" button |
| `OUTDOOR_WALK` | 🌤️ | Outdoor Leaflet map | "I've reached the destination" button |
| `BUILDING_ENTRY` | 🏢 | Confirmation card | "I've entered the building" button |

Every leg object has: `{ type, label, icon, confirmLabel, subtext?, buildingId?, floor?, startNodeId?, endNodeId?, ... }`

---

## Step 3 — Orchestrator State Machine (`src/hooks/useOrchestrator.js`)

The hook manages a 4-state finite state machine. It never makes routing decisions — it just tracks where the user is in the journey.

```
                  planRoute()
    ┌─────────────────────────────────────────────┐
    │                                             ▼
  IDLE                                   SHOWING_SUMMARY
    ▲                                             │
    │  reset()                   beginNavigation()│
    │◄────────────────────────────────────────────┤
    │                                             ▼
    │                                        LEG_ACTIVE ──completeLeg()──► LEG_ACTIVE
    │                                             │                        (next leg)
    │  reset()                                    │ completeLeg() on last leg
    │◄────────────────────────────────────────────▼
    │                                          ARRIVED
    └─────────────────────────────────────────────▲
                        reset()                   │
```

### What each state renders (in `HybridNavigatorPage.jsx`)

| State | What is shown |
|---|---|
| `IDLE` | `HybridLocationPicker` — building/floor/room selector |
| `SHOWING_SUMMARY` | `JourneySummary` — full step list with Begin button |
| `LEG_ACTIVE` | The current leg's component (floor plan / outdoor map / confirmation card) |
| `ARRIVED` | Arrival screen with "Plan Another Journey" |

---

## Step 4 — Leg Rendering (`HybridNavigatorPage.jsx → ActiveLeg`)

When `oState === LEG_ACTIVE`, the `ActiveLeg` component looks at `currentLeg.type` and renders the correct component:

```
leg.type === "INDOOR_NAVIGATE"               → IndoorNavView
leg.type === "OUTDOOR_WALK"                  → OutdoorView  (Leaflet map)
leg.type === "FLOOR_TRANSITION"              → ConfirmationCard
leg.type === "BUILDING_EXIT"                 → ConfirmationCard
leg.type === "BUILDING_ENTRY"                → ConfirmationCard
```

Each component receives `onComplete` (which is `completeLeg` from the orchestrator). When the user taps the confirm button, `onComplete()` is called, the orchestrator advances `legIndex`, and the page re-renders with the next leg.

---

## Step 5 — Indoor Floor Plan Rendering (`IndoorNavView.jsx`)

For `INDOOR_NAVIGATE` legs:

1. Reads `leg.buildingId` and `leg.floor`
2. Calls `building.getLayoutJson(floor)` from the registry to get the SVG/canvas data
3. Passes that data to `EnhancedFloorPlan` (the untouched indoor component)
4. Shows an instruction bar above: "From [startRoom] → [destRoom]"
5. Shows a confirm button below

The `EnhancedFloorPlan` component renders the full interactive floor plan. It receives the layout data as a prop and handles all drawing internally.

---

## Data Flow Summary (full cross-campus example)

```
User selects:  SIRTC / F2 / Seminar Hall  →  ADMIN / F1 / Principal Cabin

planJourney() produces 7 legs:
  [0] INDOOR_NAVIGATE  SIRTC/F2  Seminar Hall → Corridor (staircase)
  [1] FLOOR_TRANSITION SIRTC     F2 → F1
  [2] INDOOR_NAVIGATE  SIRTC/F1  Corridor → Reception (entry)
  [3] BUILDING_EXIT    SIRTC
  [4] OUTDOOR_WALK     SIRTC → ADMIN
  [5] BUILDING_ENTRY   ADMIN
  [6] INDOOR_NAVIGATE  ADMIN/F1  Reception → Principal Cabin

useOrchestrator holds: legs=[...7 legs...], legIndex=0, state=LEG_ACTIVE

User completes each leg one by one. legIndex increments: 0→1→2→3→4→5→6
After leg 6: state → ARRIVED
```

---

## File Map

```
src/
├── data/
│   └── buildingRegistry.js         ← Register buildings here
├── utils/
│   └── journeyPlanner.js           ← Pure routing logic
├── hooks/
│   └── useOrchestrator.js          ← State machine
├── routes/
│   └── HybridNavigatorPage.jsx     ← Top-level page + leg renderer
├── components/
│   ├── Hybrid/
│   │   ├── HybridLocationPicker.jsx  ← From/To selector UI
│   │   ├── JourneySummary.jsx        ← Journey overview screen
│   │   ├── ConfirmationCard.jsx      ← Transition confirmation UI
│   │   └── OutdoorView.jsx           ← Wraps outdoor Leaflet map
│   └── Indoor/
│       └── IndoorNavView.jsx         ← Wraps EnhancedFloorPlan with nav overlay
└── indoor/
    ├── enhanced_floor_plan.jsx       ← DO NOT TOUCH — renders floor plans
    └── data/
        ├── admin_building.js         ← Floor plan data: Admin Block
        └── library.js                ← Floor plan data: Central Library
```

---

## Why There Are No Sensors

The system uses **manual confirmation gates** at every transition point. The user physically walks and taps a button to confirm they've arrived. This is by design — there is no GPS or Bluetooth beacon system indoors, so the system never auto-advances. Every leg ends with a button the user must press.
