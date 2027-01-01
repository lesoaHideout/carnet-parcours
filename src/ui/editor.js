import { Graph } from "../core/graph.js";
import { vertexName } from "../core/naming.js";
import { renderGraph, RADIUS } from "./renderer.js";

const HINTS = {
  vertex: "Clique sur une zone vide pour ajouter un sommet.",
  edge: "Clique sur deux sommets pour les relier.",
  start: "Clique sur le sommet de départ.",
};
const MIN_GAP = RADIUS * 2 + 16;
const MARGIN = RADIUS + 24;

export function createEditor({ svg, toolbar, caption }) {
  const state = {
    graph: new Graph(),
    positions: new Map(),
    mode: "vertex",
    selected: null,
    start: null,
    locked: false,
  };

  function draw(message = HINTS[state.mode]) {
    renderGraph(svg, state.graph, state.positions, {
      selected: state.selected,
      start: state.start,
    });
    caption.textContent = message;
    for (const button of toolbar.querySelectorAll("[data-mode]")) {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.mode === state.mode),
      );
    }
  }

  function addVertex({ x, y }) {
    const tooClose = [...state.positions.values()].some(
      (p) => Math.hypot(p.x - x, p.y - y) < MIN_GAP,
    );
    if (tooClose) return "Trop près d'un autre sommet.";

    const id = vertexName(state.positions.size);
    state.graph.addVertex(id);
    state.positions.set(id, { x, y });
    return `Sommet ${id} ajouté.`;
  }

  function pickForEdge(id) {
    if (state.selected === null) {
      state.selected = id;
      return `${id} sélectionné : choisis le second sommet.`;
    }
    const first = state.selected;
    state.selected = null;
    if (first === id) return "Sélection annulée.";
    return state.graph.addEdge(first, id)
      ? `Arête ${first} – ${id} créée.`
      : "Cette arête existe déjà.";
  }

  function pickStart(id) {
    state.start = id;
    return `Départ choisi : ${id}.`;
  }

  function clear() {
    state.graph = new Graph();
    state.positions.clear();
    state.selected = null;
    state.start = null;
  }

  function loadExample() {
    clear();
    for (const [x, y] of [
      [400, 80],
      [240, 220],
      [560, 220],
      [400, 360],
      [680, 380],
    ]) {
      addVertex({ x, y });
    }
    for (const [a, b] of ["AB", "AC", "BD", "CD"]) state.graph.addEdge(a, b);
  }

    function showStep(step) {
      renderGraph(svg, state.graph, state.positions, {
        step,
        start: state.start,
      });
      caption.textContent = step.message;
    }

      function setLocked(locked) {
        state.locked = locked;
        for (const button of toolbar.querySelectorAll("button")) {
          button.disabled = locked;
        }
      }

  svg.addEventListener("click", (event) => {
    if (state.locked) return;
    const id = event.target.closest("[data-id]")?.dataset.id;
    let message;
    if (state.mode === "vertex" && !id)
      message = addVertex(toBoardPoint(svg, event));
    else if (state.mode === "edge" && id) message = pickForEdge(id);
    else if (state.mode === "start" && id) message = pickStart(id);
    draw(message);
  });

  toolbar.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const { mode, action } = button.dataset;
    if (mode) state.mode = mode;
    if (action === "clear") clear();
    if (action === "example") loadExample();
    state.selected = null;
    draw();
  });

  draw();
    return { state, draw, showStep, setLocked };
}

function toBoardPoint(svg, event) {
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(
    svg.getScreenCTM().inverse(),
  );
  const { width, height } = svg.viewBox.baseVal;
  const clamp = (value, max) => Math.min(Math.max(value, MARGIN), max - MARGIN);
  return { x: clamp(point.x, width), y: clamp(point.y, height) };
}
