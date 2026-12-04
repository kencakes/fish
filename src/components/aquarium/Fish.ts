import fishImage from "../../assets/images/fish.png";

import { createElement } from "../../utils/dom";

import { FishAccessories } from "../wardrobe/FishAccessories";

import { subscribeToEffects } from "../../game/effects";
import { petFish } from "../../game/actions";

export function Fish(): HTMLDivElement {
  const container = createElement(
    "div",
    "fish-container"
  );

  const body = createElement(
    "div",
    "fish-body"
  );

  const image = createElement(
    "img",
    "fish-image"
  );

  image.src = fishImage;
  image.alt = "My handsome boyfriend fish";
  image.draggable = false;

  body.append(
    image,
    FishAccessories()
  );

  container.append(body);

  let petTimeout: number | undefined;

  subscribeToEffects((effect) => {
    if (effect !== "pets") return;

    window.clearTimeout(petTimeout);

    container.classList.remove("fish--petted");

    void container.offsetWidth;

    container.classList.add("fish--petted");

    petTimeout = window.setTimeout(() => {
      container.classList.remove("fish--petted");
    }, 800);
  });

  image.addEventListener("click", () => {
    petFish();
  });

  return container;
}