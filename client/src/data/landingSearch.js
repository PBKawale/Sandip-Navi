const SEARCH_ITEMS = [
  {
    id: "indoor-hod-c",
    type: "indoor",
    label: "Hod Cabin C building",
    subtitle: "Building C • HOD Cabin IT • CF-3",
    keywords: ["hod cabin c building", "hod cabin", "c building hod", "cf-3", "hod cabin it"],
    buildingRoute: "/buildingC/ENTRY_C/F1_ROOM_HOD_CF3",
    targetNodeId: "F1_ROOM_HOD_CF3",
  },
  {
    id: "indoor-hod-dept-c",
    type: "indoor",
    label: "Hod cabin and department area C building",
    subtitle: "Building C • HOD Cabin and Department Area • G2_ROOM_HOD",
    keywords: [
      "hod cabin and department area c building",
      "hod cabin department area",
      "department area c building",
      "g2_room_hod",
    ],
    buildingRoute: "/buildingC/ENTRY_C/G2_ROOM_HOD",
    targetNodeId: "G2_ROOM_HOD",
  },
  {
    id: "indoor-cg12",
    type: "indoor",
    label: "Cg12 Class room C building",
    subtitle: "Building C • Class Room • CG-12",
    keywords: ["cg12 class room c building", "cg12", "class room cg-12", "classroom cg-12", "building c cg12"],
    buildingRoute: "/buildingC/ENTRY_C/G2_ROOM_CLASS1",
    targetNodeId: "G2_ROOM_CLASS1",
  },
  {
    id: "indoor-project-c",
    type: "indoor",
    label: "Project Lab C building",
    subtitle: "Building C • Project Lab • CS-2",
    keywords: ["project lab c building", "project lab", "cs-2", "building c project lab"],
    buildingRoute: "/buildingC/ENTRY_C/F2_ROOM_PROJ_CS2",
    targetNodeId: "F2_ROOM_PROJ_CS2",
  },
  {
    id: "indoor-design-c",
    type: "indoor",
    label: "Computer Design lab C building",
    subtitle: "Building C • Computer Design Lab • CL-03",
    keywords: ["computer design lab c building", "computer design lab", "cl-03", "building c design lab"],
    buildingRoute: "/buildingC/ENTRY_C/B_ROOM_DESIGN",
    targetNodeId: "B_ROOM_DESIGN",
  },
  {
    id: "indoor-office-b",
    type: "indoor",
    label: "Department Office B building",
    subtitle: "Building B • Department Office • BG-12",
    keywords: ["department office b building", "department office", "bg-12", "building b office"],
    buildingRoute: "/buildingB/ENTRY_B/GF_ROOM_OFFICE",
    targetNodeId: "GF_ROOM_OFFICE",
  },
  {
    id: "indoor-staff-b",
    type: "indoor",
    label: "Staff Room B building",
    subtitle: "Building B • Staff Room • BG-7",
    keywords: ["staff room b building", "staff room", "bg-7", "building b staff room"],
    buildingRoute: "/buildingB/ENTRY_B/GF_ROOM_STAFF",
    targetNodeId: "GF_ROOM_STAFF",
  },
  {
    id: "indoor-staff-c",
    type: "indoor",
    label: "Staff Room C building",
    subtitle: "Building C • Staff Room • CG-10",
    keywords: ["staff room c building", "staff room c", "cg-10", "building c staff room"],
    buildingRoute: "/buildingC/ENTRY_C/G2_ROOM_STAFF",
    targetNodeId: "G2_ROOM_STAFF",
  },
  {
    id: "indoor-staff-cg10",
    type: "indoor",
    label: "Staff room CG-10",
    subtitle: "Building C • Staff Room • CG-10",
    keywords: [
      "staff room cg 10",
      "staff room cg-10",
      "cg-10",
      "building c staff room",
    ],
    buildingRoute: "/buildingC/ENTRY_C/G2_ROOM_STAFF",
    targetNodeId: "G2_ROOM_STAFF",
  },
  {
    id: "indoor-seminar-c",
    type: "indoor",
    label: "Seminar hall C building",
    subtitle: "Building C • Seminar Hall • CG-9",
    keywords: ["seminar hall c building", "seminar hall", "cg-9", "building c seminar hall"],
    buildingRoute: "/buildingC/ENTRY_C/G2_ROOM_SEMINAR",
    targetNodeId: "G2_ROOM_SEMINAR",
  },
  {
    id: "indoor-software-c",
    type: "indoor",
    label: "Software laboratory C building",
    subtitle: "Building C • Software Laboratory • CF-9",
    keywords: [
      "software laboratory c building",
      "software lab c building",
      "cf-9",
      "building c software laboratory",
    ],
    buildingRoute: "/buildingC/ENTRY_C/F1_ROOM_SOFT_CF9",
    targetNodeId: "F1_ROOM_SOFT_CF9",
  },
  {
    id: "indoor-exam-office-core",
    type: "indoor",
    label: "Controller of examination office core building",
    subtitle: "Core Building • Controller of Examination Office • CRF-2",
    keywords: [
      "controller of examination office core building",
      "controller of examination office",
      "exam office core building",
      "crf-2",
    ],
    buildingRoute: "/coreBuilding/exam-office",
    targetNodeId: "exam-office",
  },
  {
    id: "indoor-register-admin",
    type: "indoor",
    label: "Register office admin block",
    subtitle: "Admin Block • Register Office • ADG-6",
    keywords: [
      "register office admin block",
      "register office",
      "adg-6",
      "admin block register office",
    ],
    buildingRoute: "/adminBuilding/register-office",
    targetNodeId: "register-office",
  },
  {
    id: "building-admin",
    type: "building",
    label: "Admin Block",
    subtitle: "Outdoor building destination",
    keywords: ["admin block", "admin", "siem admin"],
    outdoorDestination: "Admin Block",
  },
  {
    id: "building-boys-hostel",
    type: "building",
    label: "Boys Hostel",
    subtitle: "Outdoor building destination",
    keywords: ["boys hostel", "hostel boys", "boys hostel block"],
    outdoorDestination: "Boys hostel",
  },
  {
    id: "building-girls-hostel",
    type: "building",
    label: "Girls Hostel",
    subtitle: "Outdoor building destination",
    keywords: ["girls hostel", "hostel girls", "ladies hostel"],
    outdoorDestination: "Girls Hostel",
  },
  {
    id: "building-a",
    type: "building",
    label: "Building A",
    subtitle: "Open outdoor campus map",
    keywords: ["building a", "a building"],
    outdoorDestination: null,
  },
  {
    id: "building-b",
    type: "building",
    label: "Building B",
    subtitle: "Open outdoor campus map",
    keywords: ["building b", "b building"],
    outdoorDestination: null,
  },
  {
    id: "building-c",
    type: "building",
    label: "Building C",
    subtitle: "Open outdoor campus map",
    keywords: ["building c", "c building"],
    outdoorDestination: null,
  },
  {
    id: "building-d",
    type: "building",
    label: "Building D",
    subtitle: "Open outdoor campus map",
    keywords: ["building d", "d building"],
    outdoorDestination: null,
  },
  {
    id: "building-e",
    type: "building",
    label: "Building E",
    subtitle: "Open outdoor campus map",
    keywords: ["building e", "e building"],
    outdoorDestination: null,
  },
];

export const LANDING_SEARCH_ITEMS = SEARCH_ITEMS;

export function normalizeSearchText(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

export function filterLandingSearchItems(query) {
  const normalizedQuery = normalizeSearchText(query);

  if (!normalizedQuery) {
    return LANDING_SEARCH_ITEMS;
  }

  const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

  return LANDING_SEARCH_ITEMS.filter((item) => {
    const haystack = normalizeSearchText(
      [item.label, item.subtitle, ...(item.keywords || [])].join(" ")
    );

    return tokens.every((token) => haystack.includes(token));
  });
}
