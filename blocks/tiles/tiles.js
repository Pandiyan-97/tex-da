import { createOptimizedPicture } from "../../scripts/aem.js";

export default function decorate(block) {
  const ul = document.createElement("ul");

  [...block.children].forEach((row) => {
    const li = document.createElement("li");

    while (row.firstElementChild) li.append(row.firstElementChild);

    [...li.children].forEach((cell) => {
      const hasOnlyPicture =
        cell.children.length === 1 && cell.querySelector("picture");
      cell.className = hasOnlyPicture ? "tiles-image" : "tiles-body";
    });

    ul.append(li);
  });

  ul.querySelectorAll("picture > img").forEach((img) => {
    img
      .closest("picture")
      .replaceWith(
        createOptimizedPicture(img.src, img.alt, false, [{ width: "600" }]),
      );
  });

  block.replaceChildren(ul);
}
