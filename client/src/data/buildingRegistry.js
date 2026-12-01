import { adminBuildingGround } from "../indoor/data/buildings/AdminBuilding/adminBuildingGround.js";
import { libraryLayoutJson }   from "../indoor/data/library.js";
import { buildingAbasement }   from "../indoor/data/buildingAbasement.js";
import { coreBuildingGround }  from "../indoor/data/buildings/CoreBuilding/coreBuildingGround.js";

// Sandip campus buildings — names taken from outdoor GeoJSON
// ADMIN, LIBRARY, AL_BUILDING, CORE_BUILDING have real floor plan data.
// HOSTEL, SIRTC, and SU_MAIN use shared dummy layouts with realistic room names.

export const BUILDINGS = [
  // ── 1. Admin Block (SIEM) ─────────────────────────────────────
  // Real floor plan: admin_building.js
  // Single-floor administrative building (Principal, Registration, T&P Cell)
  {
    id: "ADMIN",
    label: "Admin Block (SIEM)",
    shortLabel: "Admin Block",
    totalFloors: 1,
    entryNodeId: "reception",        // front desk — first room from entrance
    stairNodeId: "passage-vertical", // central corridor connecting all rooms
    getLayoutJson: (_floor) => adminBuildingGround,
    getRooms: (_floor) => [
      { nodeId: "principal-cabin",    label: "Principal's Cabin" },
      { nodeId: "reception",          label: "Reception / Main Entrance" },
      { nodeId: "training-placement", label: "Training & Placement Cell (ADG-7)" },
      { nodeId: "register-office",    label: "Registrar's Office (ADG-6)" },
      { nodeId: "passage-vertical",   label: "Central Corridor" },
      { nodeId: "maintenance-room",   label: "Maintenance Room (ADG-10)" },
      { nodeId: "mens-washroom",      label: "Men's Washroom (ADG-9)" },
      { nodeId: "womens-washroom",    label: "Women's Washroom (ADG-8)" },
    ],  
  },

  // ── 2. Central Library ────────────────────────────────────────
  // Real floor plan: library.js
  // Single-floor library with reading area, book shelf, staircase
  {
    id: "LIBRARY",
    label: "Central Library",
    shortLabel: "Library",
    totalFloors: 1,
    entryNodeId: "central-library",  // main floor — first area from entrance
    stairNodeId: "staircase",        // staircase node (navigable, selectable: true)
    getLayoutJson: (_floor) => libraryLayoutJson,
    getRooms: (_floor) => [
      { nodeId: "central-library",  label: "Central Library Hall (L-01)" },
      { nodeId: "top-reading-area", label: "Reading Area" },
      { nodeId: "enquiry-table",    label: "Enquiry / Issue Counter" },
      { nodeId: "book-shelf",       label: "Book Shelf / Stack Room" },
      { nodeId: "passage",          label: "Right Passage" },
      { nodeId: "staircase",        label: "Staircase (UP / DN)" },
    ],
  },

  // ── 3. Hostel ─────────────────────────────────────────────────
  // Dummy floor plan: reuses library.js canvas
  // 4-floor residential hostel — ground floor has common areas, upper floors have rooms
  {
    id: "HOSTEL",
    label: "Hostel",
    shortLabel: "Hostel",
    totalFloors: 4,
    entryNodeId: "central-library",  // maps to: Warden's Office / main entry area
    stairNodeId: "staircase",        // maps to: staircase node in library layout
    getLayoutJson: (_floor) => libraryLayoutJson,
    getRooms: (floor) => {
      if (floor === 1) return [
        { nodeId: "central-library",  label: "Warden's Office" },
        { nodeId: "top-reading-area", label: "Common Room / Recreation Hall" },
        { nodeId: "enquiry-table",    label: "Visitor's Lounge" },
        { nodeId: "book-shelf",       label: "Notice Board Area" },
        { nodeId: "passage",          label: "Ground Floor Corridor" },
        { nodeId: "staircase",        label: "Staircase" },
      ];
      if (floor === 2) return [
        { nodeId: "top-reading-area", label: "Room 201" },
        { nodeId: "enquiry-table",    label: "Room 202" },
        { nodeId: "central-library",  label: "Room 203" },
        { nodeId: "book-shelf",       label: "Room 204" },
        { nodeId: "passage",          label: "Floor 2 Corridor" },
        { nodeId: "staircase",        label: "Staircase" },
      ];
      if (floor === 3) return [
        { nodeId: "top-reading-area", label: "Room 301" },
        { nodeId: "enquiry-table",    label: "Room 302" },
        { nodeId: "central-library",  label: "Room 303" },
        { nodeId: "book-shelf",       label: "Room 304" },
        { nodeId: "passage",          label: "Floor 3 Corridor" },
        { nodeId: "staircase",        label: "Staircase" },
      ];
      // floor 4
      return [
        { nodeId: "top-reading-area", label: "Room 401" },
        { nodeId: "enquiry-table",    label: "Room 402" },
        { nodeId: "central-library",  label: "Room 403" },
        { nodeId: "book-shelf",       label: "Study Room" },
        { nodeId: "passage",          label: "Floor 4 Corridor" },
        { nodeId: "staircase",        label: "Staircase" },
      ];
    },
  },

  // ── 4. SIRTC ──────────────────────────────────────────────────
  // Dummy floor plan: reuses admin_building.js canvas
  // 3-floor academic block — classrooms, labs, faculty rooms per floor
  {
    id: "SIRTC",
    label: "SIRTC",
    shortLabel: "SIRTC",
    totalFloors: 3,
    entryNodeId: "reception",        // maps to: reception/front desk in admin layout
    stairNodeId: "passage-vertical", // maps to: central corridor in admin layout
    getLayoutJson: (_floor) => adminBuildingGround,
    getRooms: (floor) => {
      if (floor === 1) return [
        { nodeId: "reception",          label: "Reception / Main Entrance" },
        { nodeId: "principal-cabin",    label: "Director's Cabin" },
        { nodeId: "register-office",    label: "Administrative Office" },
        { nodeId: "training-placement", label: "Seminar Hall" },
        { nodeId: "passage-vertical",   label: "Ground Floor Corridor" },
        { nodeId: "maintenance-room",   label: "Housekeeping Room" },
        { nodeId: "mens-washroom",      label: "Men's Washroom" },
        { nodeId: "womens-washroom",    label: "Women's Washroom" },
      ];
      if (floor === 2) return [
        { nodeId: "reception",          label: "Floor 2 Lobby" },
        { nodeId: "principal-cabin",    label: "HOD Cabin (CS/IT)" },
        { nodeId: "register-office",    label: "HOD Cabin (Commerce)" },
        { nodeId: "training-placement", label: "Classroom 201" },
        { nodeId: "passage-vertical",   label: "Floor 2 Corridor" },
        { nodeId: "maintenance-room",   label: "Computer Lab" },
        { nodeId: "mens-washroom",      label: "Men's Washroom" },
        { nodeId: "womens-washroom",    label: "Women's Washroom" },
      ];
      // floor 3
      return [
        { nodeId: "reception",          label: "Floor 3 Lobby" },
        { nodeId: "principal-cabin",    label: "Faculty Room" },
        { nodeId: "register-office",    label: "Research Lab" },
        { nodeId: "training-placement", label: "Classroom 301" },
        { nodeId: "passage-vertical",   label: "Floor 3 Corridor" },
        { nodeId: "maintenance-room",   label: "Project Lab" },
        { nodeId: "mens-washroom",      label: "Men's Washroom" },
        { nodeId: "womens-washroom",    label: "Women's Washroom" },
      ];
    },
  },

  // ── 5. AL Building ────────────────────────────────────────────
  // Real floor plan: buildingAbasement.js
  // Ground floor — electronics and computing labs (AL-01 to AL-05)
  {
    id: "AL_BUILDING",
    label: "AL Building",
    shortLabel: "AL Building",
    totalFloors: 1,
    entryNodeId: "passage",          // main horizontal corridor — central hub
    stairNodeId: "staircase",        // staircase node (selectable: true)
    getLayoutJson: (_floor) => buildingAbasement,
    getRooms: (_floor) => [
      { nodeId: "passage",                label: "Main Corridor (Passage)" },
      { nodeId: "computer-centre",        label: "Computer Centre (AL-04)" },
      { nodeId: "system-it-support",      label: "System & IT Support (AL-05)" },
      { nodeId: "staircase",              label: "Staircase" },
      { nodeId: "scrutiny-centre",        label: "Scrutiny Centre (AL-02)" },
      { nodeId: "digital-electronics-lab",label: "Digital Electronics Lab (AL-03)" },
      { nodeId: "pcb-design-lab",         label: "PCB Design Lab (AL-01)" },
    ],
  },

  // ── 6. Core Building (F1) ─────────────────────────────────────
  // Real floor plan: coreBuildingF1.js
  // Floor 1 — engineering labs and seminar hall (CRG series)
  {
    id: "CORE_BUILDING",
    label: "Core Building",
    shortLabel: "Core Building",
    totalFloors: 1,
    entryNodeId: "passage",          // central passage — main entry point
    stairNodeId: "staircase",        // staircase at bottom-centre of floor
    getLayoutJson: (_floor) => coreBuildingGround,
    getRooms: (_floor) => [
      { nodeId: "passage",           label: "Central Passage" },
      { nodeId: "multimedia-lab",    label: "Multimedia Lab (CRG-5)" },
      { nodeId: "seminar-hall",      label: "PG / MBA Seminar Hall (CRG-3)" },
      { nodeId: "chemistry-lab",     label: "Engineering Chemistry Lab (CRG-2)" },
      { nodeId: "machine-lab",       label: "Machine Lab (CRG-1B)" },
      { nodeId: "computer-lab",      label: "Computer Lab (CRG-4)" },
      { nodeId: "basic-electrical",  label: "Basic Electrical Lab (CRG-1A)" },
      { nodeId: "staircase",         label: "Staircase" },
    ],
  },

  // ── 7. Sandip University (Main Block) ─────────────────────────
  // Dummy floor plan: reuses admin_building.js canvas
  // Source: "Sandip University" feature in outdoor campus GeoJSON
  // 2-floor central administration and examination block
  {
    id: "SU_MAIN",
    label: "Sandip University (Main Block)",
    shortLabel: "SU Main Block",
    totalFloors: 2,
    entryNodeId: "reception",        // maps to: reception/front desk in admin layout
    stairNodeId: "passage-vertical", // maps to: central corridor in admin layout
    getLayoutJson: (_floor) => adminBuildingGround,
    getRooms: (floor) => {
      if (floor === 1) return [
        { nodeId: "reception",          label: "Reception / Information Desk" },
        { nodeId: "principal-cabin",    label: "Vice Chancellor's Office" },
        { nodeId: "register-office",    label: "Registrar's Office" },
        { nodeId: "training-placement", label: "Examination Cell" },
        { nodeId: "passage-vertical",   label: "Ground Floor Corridor" },
        { nodeId: "maintenance-room",   label: "Security Room" },
        { nodeId: "mens-washroom",      label: "Men's Washroom" },
        { nodeId: "womens-washroom",    label: "Women's Washroom" },
      ];
      // floor 2
      return [
        { nodeId: "reception",          label: "Floor 2 Lobby" },
        { nodeId: "principal-cabin",    label: "Pro Vice Chancellor's Office" },
        { nodeId: "register-office",    label: "Finance & Accounts Office" },
        { nodeId: "training-placement", label: "Board Room / Conference Hall" },
        { nodeId: "passage-vertical",   label: "Floor 2 Corridor" },
        { nodeId: "maintenance-room",   label: "IT & Network Room" },
        { nodeId: "mens-washroom",      label: "Men's Washroom" },
        { nodeId: "womens-washroom",    label: "Women's Washroom" },
      ];
    },
  },
];

export const getBuildingById = (id) => BUILDINGS.find((b) => b.id === id) ?? null;
