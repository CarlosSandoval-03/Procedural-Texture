import type p5 from "p5";
import { INITIAL_PATTERN, PATTERNS, TEXTURE_SCALE } from "../config";
import { t } from "../i18n";
import { LabeledSlider } from "./LabeledSlider";

// The panel in the top right corner that picks the pattern and how many times
// it repeats across a face.
export class TextureControls {
  readonly #panel: p5.Element;
  readonly #pattern: HTMLSelectElement;
  readonly #scale: LabeledSlider;

  constructor(p: p5) {
    this.#panel = p.createDiv().class("texture-controls");
    const parent = this.#panel;

    // A <label> around the select names it for screen readers too.
    const row = p.createElement("label").class("control").parent(parent);
    p.createSpan(t("texture.pattern")).class("control-name").parent(row);
    // p5's typings leave out a select's options, so it is built by hand.
    this.#pattern = document.createElement("select");
    for (const pattern of PATTERNS) {
      const label = t(`texture.patterns.${pattern}`);
      const initial = pattern === INITIAL_PATTERN;
      this.#pattern.add(new Option(label, pattern, initial, initial));
    }
    row.elt.append(this.#pattern);

    this.#scale = new LabeledSlider(p, {
      parent,
      label: t("texture.scale"),
      initial: TEXTURE_SCALE.initial,
    });
  }

  // The options follow PATTERNS, so this is the index the shader expects.
  get patternIndex(): number {
    return this.#pattern.selectedIndex;
  }

  get scale(): number {
    return this.#scale.value;
  }

  remove(): void {
    this.#panel.remove();
  }
}
