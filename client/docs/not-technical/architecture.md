# How the App is Organized (Architecture)

This explains how the different parts of SandipNav are structured and how they fit together — without any technical jargon.

---

## The Big Picture

Think of SandipNav like a well-organized office building. Different departments handle different jobs, and they talk to each other when needed. The app is organized the same way — different folders and files each have a specific job.

---

## The Main Sections

### 1. Pages (The Rooms You Visit)

These are the full screens you see when you open the app:

- **Landing Page** — The welcome screen with a brief intro and a button to start navigating
- **Map Page** — Shows just the outdoor campus map (for exploring)
- **Hybrid Navigator Page** — The main navigation screen where you pick where to go
- **About, Features, Contact** — Informational pages

Each page is like a room in the building — you enter it, see what's inside, then leave.

---

### 2. Components (The Furniture Inside Each Room)

Components are the smaller reusable pieces that make up each page. Examples:

- The map widget
- The "locate me" button
- The room selector dropdowns
- The animated floor plan
- The journey summary card

Just like furniture can be moved from room to room, components can be used on multiple pages without rewriting them.

---

### 3. The Orchestrator (The Brain)

The most important behind-the-scenes piece is called the **Orchestrator**. It is like a stage director — it knows what step of the journey you are on and decides what to show you next.

The orchestrator always knows which of four "states" it is in:

| State | What's Happening |
|---|---|
| **IDLE** | User hasn't started yet — showing the location picker |
| **SHOWING SUMMARY** | User has planned a route — showing a preview of all steps |
| **LEG ACTIVE** | User is currently on a step of the journey |
| **ARRIVED** | User has reached their destination |

It moves through these states one at a time, never skipping.

---

### 4. The Journey Planner (The Strategist)

Before navigation starts, a component called the **Journey Planner** figures out all the steps needed to get from A to B. It breaks the journey into "legs":

- An indoor walk leg (walk inside a building on one floor)
- A floor transition leg (take stairs to another floor)
- A building exit leg (leave the building)
- An outdoor walk leg (cross the campus)
- A building entry leg (enter the destination building)

It figures out which legs are needed and in what order, depending on where you start and where you're going.

---

### 5. Indoor Floor Plans (The Blueprints)

Each building has its own folder of data describing its floor plan:

- What rooms exist and where they are
- How rooms connect to each other (via corridors)
- Where the staircases and exits are

This data is used to draw the floor plan on screen and to find the shortest walking path inside the building.

outdoor data at => src/indoor/data
---

### 6. The Data Files (The Reference Library)

There are two important reference files:

- **Building Registry** — A master list of all buildings, their floors, their entry points, and their staircase locations
- **Transition Registry** — A list of how to get between floors and how to exit each building

These are like the directory boards you see in building lobbies.

---

### 7. The Outdoor Map Data

A single file called `data.geojson` contains the entire campus map — all the building outlines, roads, paths, and open spaces. This file is loaded once and used to draw the outdoor map.

---

## How These Pieces Connect

```
User opens app
    ↓
Landing Page shows
    ↓
User goes to Hybrid Navigator
    ↓
Location Picker (Component) lets user choose start + end
    ↓
Journey Planner using Dijkstra's algorithm figures out all steps
    ↓
Orchestrator takes over and shows steps one by one
    ↓
For indoor steps → Floor Plan is shown (from Building Data)
For outdoor steps → Campus Map is shown (from GeoJSON data)
    ↓
User confirms each step → Orchestrator moves to next step
    ↓
All steps done → Arrived screen shown
```

---

## Folder Structure at a Glance

```
src/
├── pages/          ← Full screens (Landing, Map, etc.)
├── routes/         ← Navigation pages
├── components/     ← Reusable UI pieces (map, buttons, cards)
├── hooks/          ← The Orchestrator and other logic
├── utils/          ← Journey planner and math helpers
├── indoor/         ← Floor plan data and renderers
└── data/           ← Building and transition registries

assets/
└── data.geojson    ← The outdoor campus map
```
