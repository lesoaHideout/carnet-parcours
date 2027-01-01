export class Queue {
  #items = new Map();
  #head = 0;
  #tail = 0;

  enqueue(item) {
    this.#items.set(this.#tail++, item);
  }

  dequeue() {
    if (this.isEmpty) return undefined;
    const item = this.#items.get(this.#head);
    this.#items.delete(this.#head++);
    return item;
  }

  get isEmpty() {
    return this.#head === this.#tail;
  }

  toArray() {
    return [...this.#items.values()];
  }
}
