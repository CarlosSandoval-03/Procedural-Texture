import type p5 from "p5";
import { TEXTURE_SCALE } from "../config";

export interface LabeledSliderOptions {
  readonly parent: p5.Element;
  readonly label: string;
  readonly initial: number;
}

// A slider with its name, the range input, and the value it is set to.
export class LabeledSlider {
  readonly #input: p5.Element;

  constructor(p: p5, { parent, label, initial }: LabeledSliderOptions) {
    // A <label> around the input names it for screen readers too.
    const row = p.createElement("label").class("control").parent(parent);
    p.createSpan(label).class("control-name").parent(row);
    const { min, max, step } = TEXTURE_SCALE;
    this.#input = p.createSlider(min, max, initial, step).parent(row);
    const readout = p
      .createSpan(formatValue(initial))
      .class("slider-value")
      .parent(row);

    this.#input.input(() => readout.html(formatValue(this.value)));
  }

  get value(): number {
    return Number(this.#input.value());
  }
}

function formatValue(value: number): string {
  return value.toFixed(TEXTURE_SCALE.decimals);
}
