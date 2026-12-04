import { subscribe } from "../../game/state";
import { outfits } from "../../data/outfits";
import { createElement } from "../../utils/dom";

export function FishAccessories(): HTMLDivElement {
  const container = createElement(
    "div",
    "fish-accessories"
  );

  container.setAttribute("aria-hidden", "true");

  subscribe((state) => {
    container.replaceChildren();

    const outfit = outfits.find(
      (item) => item.id === state.currentOutfit
    );

    if (!outfit) return;

    outfit.accessories.forEach((accessory) => {
      const element = createElement(
        "span",
        "fish-accessory",
        accessory.symbol
      );

      element.style.top =
        `${accessory.top}%`;

      element.style.left =
        `${accessory.left}%`;

      element.style.fontSize =
        `${accessory.size}cqw`;

      element.style.transform = `
        translate(-50%, -50%)
        rotate(${accessory.rotation ?? 0}deg)
      `;

      container.append(element);
    });
  });

  return container;
}