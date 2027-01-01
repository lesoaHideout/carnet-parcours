import { Graph } from "./core/graph.js";
import { bfs } from "./core/bfs.js";
import { renderGraph } from "./ui/renderer.js";

const positions = new Map([
  ["A", { x: 400, y: 80 }],
  ["B", { x: 240, y: 220 }],
  ["C", { x: 560, y: 220 }],
  ["D", { x: 400, y: 360 }],
  ["E", { x: 680, y: 380 }],
]);

const graph = new Graph();
for (const id of positions.keys()) graph.addVertex(id);
[
  ["A", "B"],
  ["A", "C"],
  ["B", "D"],
  ["C", "D"],
].forEach(([a, b]) => graph.addEdge(a, b));

const step = bfs(graph, "A")[7];

renderGraph(document.querySelector("#board"), graph, positions, step);
document.querySelector("#caption").textContent = step.message;
