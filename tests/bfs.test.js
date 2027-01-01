import { test } from "node:test";
import assert from "node:assert/strict";
import { Graph } from "../src/core/graph.js";
import { bfs } from "../src/core/bfs.js";

function diamond() {
  const graph = new Graph();
  ["A", "B", "C", "D", "E"].forEach((id) => graph.addVertex(id));
  [
    ["A", "B"],
    ["A", "C"],
    ["B", "D"],
    ["C", "D"],
  ].forEach(([a, b]) => graph.addEdge(a, b));
  return graph;
}

test("le BFS visite le graphe niveau par niveau", () => {
  const last = bfs(diamond(), "A").at(-1);

  assert.deepEqual(last.order, ["A", "B", "C", "D"]);
  assert.equal(last.edgesExamined, 4);
  assert.deepEqual(last.queue, []);
  assert.equal(last.colors.D, "noir");
  assert.equal(last.colors.E, "blanc");
});

test("un sommet de départ inconnu est refusé", () => {
  assert.throws(() => bfs(diamond(), "Z"));
});
