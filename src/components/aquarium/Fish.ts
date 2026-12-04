import fishImage from "../../assets/images/fish.png";

import { createElement } from "../../utils/dom";
import { subscribeToEffects } from "../../game/effects";

export function Fish(): HTMLDivElement {
  const container = createElement(
    "div",
    "fish-container"
  );

  const image = createElement(
    "img",
    "fish-image"
  );

  image.src = fishImage;
  image.alt = "My handsome boyfriend fish";
  image.draggable = false;

  container.append(image);

  let petTimeout: number | undefined;

  subscribeToEffects((effect) => {
    if (effect !== "pets") return;

    window.clearTimeout(petTimeout);

    image.classList.remove("fish-image--petted");

    // Restart the animation on every click.
    void image.offsetWidth;

    image.classList.add("fish-image--petted");

    petTimeout = window.setTimeout(() => {
      image.classList.remove("fish-image--petted");
    }, 800);
  });

  return container;
}