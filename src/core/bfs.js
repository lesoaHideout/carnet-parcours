import { Queue } from "./queue.js";

export const Color = Object.freeze({
  WHITE: "blanc", 
  GRAY: "gris", 
  BLACK: "noir",
});

export function bfs(graph, start) {
  if (!graph.hasVertex(start)) {
    throw new Error(`Sommet inconnu : ${start}`);
  }

  const state = initialize(graph);
  const steps = [];
  const record = (message, current, edge = null) =>
    steps.push(snapshot(state, message, current, edge));

  discover(state, start);
  record(`Départ : ${start} devient gris et entre dans la file.`, start);

  while (!state.queue.isEmpty) {
    const current = state.queue.dequeue();
    record(`${current} sort de la file.`, current);

    for (const neighbor of graph.neighbors(current)) {
      examine(state, current, neighbor);
      const color = state.colors.get(neighbor);

      if (color === Color.WHITE) {
        discover(state, neighbor);
        record(`${neighbor} est découvert depuis ${current}.`, current, [
          current,
          neighbor,
        ]);
      } else {
        record(`${neighbor} est déjà ${color} : on passe.`, current, [
          current,
          neighbor,
        ]);
      }
    }

    finish(state, current);
    record(
      `${current} devient noir : tous ses voisins sont examinés.`,
      current,
    );
  }

  return steps;
}

function initialize(graph) {
  return {
    colors: new Map(graph.vertices.map((id) => [id, Color.WHITE])),
    queue: new Queue(),
    order: [],
    examined: new Set(),
  };
}

function discover(state, id) {
  state.colors.set(id, Color.GRAY);
  state.queue.enqueue(id);
  state.order.push(id);
}

function examine(state, a, b) {
  state.examined.add([a, b].sort().join("-"));
}

function finish(state, id) {
  state.colors.set(id, Color.BLACK);
}

function snapshot(state, message, current, edge) {
  return {
    message,
    current,
    edge,
    colors: Object.fromEntries(state.colors),
    queue: state.queue.toArray(),
    order: [...state.order],
    edgesExamined: state.examined.size,
  };
}
