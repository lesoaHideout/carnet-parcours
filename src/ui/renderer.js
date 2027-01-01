import { createSvg } from "./svg.js";

export const RADIUS = 26;

export function renderGraph(svg, graph, positions, view = {}) {
  svg.replaceChildren();
  drawEdges(svg, graph, positions, view);
  drawVertices(svg, graph, positions, view);
}

function drawEdges(svg, graph, positions, { step }) {
  for (const [a, b] of graph.edges) {
    const from = positions.get(a);
    const to = positions.get(b);
    const active = step?.edge?.includes(a) && step.edge.includes(b);

    createSvg(
      "line",
      {
        class: active ? "edge edge--active" : "edge",
        x1: from.x,
        y1: from.y,
        x2: to.x,
        y2: to.y,
      },
      svg,
    );
  }
}

function drawVertices(svg, graph, positions, { step, selected, start }) {
  for (const id of graph.vertices) {
    const { x, y } = positions.get(id);
    const color = step?.colors[id] ?? "blanc";
    const group = createSvg(
      "g",
      {
        class: `node node--${color}`,
        transform: `translate(${x} ${y})`,
        "data-id": id,
      },
      svg,
    );

    if (step?.current === id || selected === id) {
      createSvg("circle", { class: "node__halo", r: RADIUS + 8 }, group);
    }
    createSvg("circle", { class: "node__disc", r: RADIUS }, group);
    createSvg("text", { class: "node__label" }, group).textContent = id;

    if (start === id) {
      createSvg(
        "text",
        { class: "node__tag", y: RADIUS + 24 },
        group,
      ).textContent = "départ";
    }

    const rank = step ? step.order.indexOf(id) + 1 : 0;
    if (rank > 0) {
      createSvg(
        "text",
        { class: "node__rank", x: RADIUS + 12, y: -RADIUS - 8 },
        group,
      ).textContent = `#${rank}`;
    }
  }
}
