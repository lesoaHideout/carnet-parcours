import { test } from "node:test";
import assert from "node:assert/strict";
import { vertexName } from "../src/core/naming.js";

test("les sommets sont nommés dans l'ordre alphabétique", () => {
  assert.equal(vertexName(0), "A");
  assert.equal(vertexName(25), "Z");
  assert.equal(vertexName(26), "A1");
});
