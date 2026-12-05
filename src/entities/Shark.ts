import type p5 from "p5";
import { SHARK } from "../config";
import {
  type Mat4,
  multiply,
  scaling,
  translation,
  yRotation,
} from "../core/mat4";
import { add, scale, type Vec3 } from "../core/math";
import { Entity } from "./Entity";

export interface SharkOptions {
  readonly view: Mat4;
  readonly shader: p5.Shader;
  readonly model: p5.Geometry;
}

export class Shark extends Entity {
  readonly #view: Mat4;
  readonly #shader: p5.Shader;
  readonly #model: p5.Geometry;
  // The model comes in its own units, centered wherever it was made.
  readonly #fit: Mat4;
  #worldView: Mat4;

  constructor({ view, shader, model }: SharkOptions) {
    super();
    this.#view = view;
    this.#shader = shader;
    this.#model = model;
    const { min, max } = model.calculateBoundingBox();
    this.#fit = fitToLength(min, max, SHARK.length);
    this.#worldView = sharkWorldView(view, this.#fit, 0);
  }

  update(elapsedSeconds: number): void {
    this.#worldView = sharkWorldView(this.#view, this.#fit, elapsedSeconds);
  }

  draw(p: p5): void {
    // p5's setUniform takes a mutable array, so it gets a copy.
    this.#shader.setUniform("uWorldView", [...this.#worldView]);
    p.model(this.#model);
  }
}

// Moves the center of a model's bounding box to the origin and scales it, the
// same on every axis, until its longest side is the given length.
export function fitToLength(min: Vec3, max: Vec3, length: number): Mat4 {
  const center = scale(add(min, max), 0.5);
  const longest = Math.max(max.x - min.x, max.y - min.y, max.z - min.z);
  return multiply(scaling(length / longest), translation(scale(center, -1)));
}

// The transform from the model's own space to the camera's: fitted, then
// turned about the vertical axis through its center.
export function sharkWorldView(
  view: Mat4,
  fit: Mat4,
  elapsedSeconds: number,
): Mat4 {
  const turned = multiply(view, yRotation(SHARK.turnSpeed * elapsedSeconds));
  return multiply(turned, fit);
}
