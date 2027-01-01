const SVG_NS = "http://www.w3.org/2000/svg";

export function createSvg(tag, attributes = {}, parent) {
  const element = document.createElementNS(SVG_NS, tag);
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, value);
  }
  parent?.append(element);
  return element;
}
