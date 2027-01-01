import { Graph } from "../src/core/graph.js";
import { bfs } from "../src/core/bfs.js";

const graph = new Graph();
["A", "B", "C", "D"].forEach((id) => graph.addVertex(id));
[
  ["A", "B"],
  ["A", "C"],
  ["B", "D"],
  ["C", "D"],
].forEach(([a, b]) => graph.addEdge(a, b));

for (const step of bfs(graph, "A")) {
  console.log(`${step.message}  | file : [${step.queue.join(", ")}]`);
}
