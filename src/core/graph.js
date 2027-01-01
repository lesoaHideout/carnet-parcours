export class Graph {
  #adjacency = new Map();

  addVertex(id) {
    if (this.hasVertex(id)) return false;
    this.#adjacency.set(id, new Set());
    return true;
  }

  addEdge(a, b) {
    if (a === b || !this.hasVertex(a) || !this.hasVertex(b)) return false;
    if (this.#adjacency.get(a).has(b)) return false;

    this.#adjacency.get(a).add(b);
    this.#adjacency.get(b).add(a);
    return true;
  }

  hasVertex(id) {
    return this.#adjacency.has(id);
  }

  neighbors(id) {
    return [...(this.#adjacency.get(id) ?? [])].sort();
  }

  get vertices() {
    return [...this.#adjacency.keys()];
  }

  get edges() {
    const list = [];
    for (const [a, neighbors] of this.#adjacency) {
      for (const b of neighbors) {
        if (a < b) list.push([a, b]);
      }
    }
    return list;
  }
}
