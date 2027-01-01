import { createEditor } from "./ui/editor.js";
import { createPlayer } from "./ui/player.js";

const $ = (selector) => document.querySelector(selector);

const editor = createEditor({
  svg: $("#board"),
  toolbar: $("#toolbar"),
  caption: $("#caption"),
});

createPlayer({
  editor,
  controls: $("#controls"),
  queueView: $("#queue"),
  orderView: $("#order"),
  summaryView: $("#summary"),
});
