import type p5 from "p5";
import { TEXTURE_SCALE } from "../config";
import { t } from "../i18n";
import { LabeledSlider } from "./LabeledSlider";

// The panel in the top right corner: the animal whose skin the spots imitate,
// and how many of them there are.
export class TextureControls {
  readonly #panel: p5.Element;
  readonly #scale: LabeledSlider;

  constructor(p: p5) {
    this.#panel = p.createDiv().class("texture-controls");
    p.createElement("h1", t("pattern.animal"))
      .class("pattern-animal")
      .parent(this.#panel);
    this.#scale = new LabeledSlider(p, {
      parent: this.#panel,
      label: t("texture.scale"),
      initial: TEXTURE_SCALE.initial,
    });
  }

  get scale(): number {
    return this.#scale.value;
  }

  remove(): void {
    this.#panel.remove();
  }
}
