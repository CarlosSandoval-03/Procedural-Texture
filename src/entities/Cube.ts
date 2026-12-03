import type p5 from "p5";
import { SPIN } from "../config";
import { type Mat4, multiply, xRotation, yRotation } from "../core/mat4";
import { Entity } from "./Entity";

// What the cube is drawn with: one shader and one mesh.
export interface CubeLook {
  readonly shader: p5.Shader;
  readonly geometry: p5.Geometry;
}

export interface CubeOptions {
  readonly view: Mat4;
  readonly look: CubeLook;
}

export class Cube extends Entity {
  readonly #view: Mat4;
  readonly #look: CubeLook;
  #worldView: Mat4;

  constructor({ view, look }: CubeOptions) {
    super();
    this.#view = view;
    this.#look = look;
    this.#worldView = cubeWorldView(view, 0);
  }

  update(elapsedSeconds: number): void {
    this.#worldView = cubeWorldView(this.#view, elapsedSeconds);
  }

  draw(p: p5): void {
    // p5's setUniform takes a mutable array, so it gets a copy.
    this.#look.shader.setUniform("uWorldView", [...this.#worldView]);
    p.model(this.#look.geometry);
  }
}

// The transform from the cube's own space to the camera's: tilted about x,
// then turned about y, both about its center at the world's origin.
export function cubeWorldView(view: Mat4, elapsedSeconds: number): Mat4 {
  const tilted = multiply(view, xRotation(SPIN.x * elapsedSeconds));
  return multiply(tilted, yRotation(SPIN.y * elapsedSeconds));
}
