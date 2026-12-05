import { describe, expect, it } from "vitest";
import { IDENTITY, type Mat4, multiply, translation } from "../core/mat4";
import type { Vec3 } from "../core/math";
import { fitToLength, sharkWorldView } from "./Shark";

function transform(m: Mat4, p: Vec3): Vec3 {
  return {
    x: m[0] * p.x + m[4] * p.y + m[8] * p.z + m[12],
    y: m[1] * p.x + m[5] * p.y + m[9] * p.z + m[13],
    z: m[2] * p.x + m[6] * p.y + m[10] * p.z + m[14],
  };
}

function expectPointCloseTo(actual: Vec3, expected: Vec3): void {
  expect(actual.x).toBeCloseTo(expected.x);
  expect(actual.y).toBeCloseTo(expected.y);
  expect(actual.z).toBeCloseTo(expected.z);
}

describe("fitToLength", () => {
  const min = { x: -6, y: -5, z: -18 };
  const max = { x: 6, y: 5, z: 14 };
  const fit = fitToLength(min, max, 2);

  it("centers the box on the origin", () => {
    expectPointCloseTo(transform(fit, { x: 0, y: 0, z: -2 }), {
      x: 0,
      y: 0,
      z: 0,
    });
  });

  it("scales the longest side to the length, keeping the proportions", () => {
    expectPointCloseTo(transform(fit, max), { x: 0.375, y: 0.3125, z: 1 });
  });
});

describe("sharkWorldView", () => {
  const view = translation({ x: 0, y: 0, z: -3 });

  it("is the fitted model in front of the camera at the start", () => {
    expect(sharkWorldView(view, IDENTITY, 0)).toEqual(multiply(view, IDENTITY));
  });

  it("turns about the model's center", () => {
    const center = transform(sharkWorldView(view, IDENTITY, 2.5), {
      x: 0,
      y: 0,
      z: 0,
    });

    expectPointCloseTo(center, { x: 0, y: 0, z: -3 });
  });

  it("turns as time passes", () => {
    expect(sharkWorldView(view, IDENTITY, 1)).not.toEqual(
      sharkWorldView(view, IDENTITY, 0),
    );
  });
});
