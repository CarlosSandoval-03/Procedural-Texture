import { describe, expect, it } from "vitest";
import { IDENTITY, translation } from "../core/mat4";
import { cubeWorldView } from "./Cube";

describe("cubeWorldView", () => {
  it("leaves the cube unturned at the start", () => {
    expect(cubeWorldView(IDENTITY, 0)).toEqual(IDENTITY);
  });

  it("spins the cube about its own center", () => {
    const view = translation({ x: 0, y: 0, z: -3 });

    cubeWorldView(view, 2.5)
      .slice(12, 15)
      .forEach((value, i) => expect(value).toBeCloseTo(view[12 + i]));
  });

  it("turns as time passes", () => {
    expect(cubeWorldView(IDENTITY, 1)).not.toEqual(cubeWorldView(IDENTITY, 0));
  });
});
