export const transitionRegistry = {
  stairs: {
    b1: { nodeId: (f) => `b1_f${f}_stair`, floors: [1,2,3], costPerFloor: 15 },
    b2: { nodeId: (f) => `b2_f${f}_stair`, floors: [1,2,3], costPerFloor: 15 },
    // ...b3, b4, b5
  },
  exits: {
    b1: {
      indoorNodeId: "b1_f1_exit",
      outdoorNodeId: "b1_outdoor_entry",   // must match node ID in your data.geojson
      lat: 20.0112, lng: 73.7898
    },
    b2: {
      indoorNodeId: "b2_f1_exit",
      outdoorNodeId: "b2_outdoor_entry",
      lat: 20.0118, lng: 73.7904
    },
  }
};