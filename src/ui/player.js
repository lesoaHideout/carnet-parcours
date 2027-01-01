import { bfs } from "../core/bfs.js";

export function createPlayer({ editor, controls, queueView, orderView, summaryView }) {
  const startButton = controls.querySelector('[data-run="start"]');
  const nextButton = controls.querySelector('[data-run="next"]');
  const resetButton = controls.querySelector('[data-run="reset"]');
  let steps = [];
  let cursor = 0;

  function show() {
    const step = steps[cursor];
    editor.showStep(step);
    renderTokens(queueView, step.queue);
    renderTokens(orderView, step.order);

    const finished = cursor === steps.length - 1;
    nextButton.disabled = finished;
    summaryView.hidden = !finished;
    if (finished) renderSummary(summaryView, step);
  }

  function setRunning(running) {
    editor.setLocked(running);
    startButton.disabled = running;
    resetButton.disabled = !running;
    nextButton.disabled = !running;
  }

  startButton.addEventListener("click", () => {
    const { graph, start } = editor.state;
    if (start === null) {
      editor.draw("Choisis d'abord un sommet de départ.");
      return;
    }
    steps = bfs(graph, start);
    cursor = 0;
    setRunning(true);
    show();
  });

  nextButton.addEventListener("click", () => {
    if (cursor >= steps.length - 1) return;
    cursor += 1;
    show();
  });

  resetButton.addEventListener("click", () => {
        summaryView.hidden = true;
    steps = [];
    setRunning(false);
    renderTokens(queueView, []);
    renderTokens(orderView, []);
    editor.draw("Parcours réinitialisé : tu peux choisir un autre départ.");
  });
}

function renderTokens(list, ids) {
  const previous = new Set([...list.children].map((item) => item.textContent));
  list.replaceChildren(
    ...ids.map((id) => {
      const item = document.createElement("li");
      item.textContent = id;
      item.classList.toggle("token--new", !previous.has(id));
      return item;
    }),
  );
}

function renderSummary(view, step) {
  const write = (name, value) => {
    view.querySelector(`[data-stat="${name}"]`).textContent = value;
  };
  write("order", step.order.join(" → "));
  write(
    "visited",
    `${step.order.length} sur ${Object.keys(step.colors).length}`,
  );
  write("edges", step.edgesExamined);
}
