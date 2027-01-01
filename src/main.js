import { createEditor } from "./ui/editor.js";

createEditor({
  svg: document.querySelector("#board"),
  toolbar: document.querySelector("#toolbar"),
  caption: document.querySelector("#caption"),
});
