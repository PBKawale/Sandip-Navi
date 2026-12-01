import { coreBuildingF2 } from "../../coreBuildingF2.js";

function remapLayout(layout, staircaseId) {
  return {
    ...layout,
    nodes: layout.nodes.map((node) =>
      node.id === "staircase" ? { ...node, id: staircaseId } : node
    ),
    edges: layout.edges.map((edge) => ({
      ...edge,
      from: edge.from === "staircase" ? staircaseId : edge.from,
      to: edge.to === "staircase" ? staircaseId : edge.to,
    })),
  };
}

const coreBuildingFirst = remapLayout(coreBuildingF2, "CORE_F_STAIRS");

export default coreBuildingFirst;
export { coreBuildingFirst };
