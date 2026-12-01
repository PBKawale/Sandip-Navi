import { coreBuildingF1 } from "../../coreBuildingF1.js";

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

const coreBuildingGround = remapLayout(coreBuildingF1, "CORE_G_STAIRS");

export default coreBuildingGround;
export { coreBuildingGround };
