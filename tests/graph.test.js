import { test } from "node:test";
import assert from "node:assert/strict";
import { Graph } from "../src/core/graph.js";

function sampleGraph() {
  const graph = new Graph();
  ["A", "B", "C"].forEach((id) => graph.addVertex(id));
  return graph;
}

test("une arête relie les deux sommets dans les deux sens", () => {
  const graph = sampleGraph();
  graph.addEdge("A", "B");

  assert.deepEqual(graph.neighbors("A"), ["B"]);
  assert.deepEqual(graph.neighbors("B"), ["A"]);
});

test("les boucles, doublons et sommets inconnus sont refusés", () => {
  const graph = sampleGraph();
  graph.addEdge("A", "B");

  assert.equal(graph.addEdge("A", "A"), false);
  assert.equal(graph.addEdge("B", "A"), false);
  assert.equal(graph.addEdge("A", "Z"), false);
  assert.equal(graph.edges.length, 1);
});
