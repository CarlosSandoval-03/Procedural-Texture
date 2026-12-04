import type { Vec3 } from "./core/math";

// RGBA from 0 to 1. Deep sea blue, darker than the sandy skin.
export const BACKGROUND = {
  red: 0.04,
  green: 0.14,
  blue: 0.22,
  alpha: 1,
} as const;

// An adult zebra shark's colors, RGB from 0 to 1: dark brown spots on a sandy
// skin.
export const PALETTE = {
  dark: [0.24, 0.16, 0.1],
  light: [0.86, 0.74, 0.52],
} as const;

// How many cells of spots fit across a face, each holding one spot.
export const TEXTURE_SCALE = {
  initial: 24,
  min: 4,
  max: 60,
  step: 1,
  decimals: 0,
} as const;

export const CAMERA = {
  position: { x: 0, y: 0, z: 2.5 },
  target: { x: 0, y: 0, z: 0 },
  up: { x: 0, y: 1, z: 0 },
  fieldOfViewDegrees: 60,
  near: 0.1,
  far: 10,
} as const satisfies Record<string, Vec3 | number>;

// Radians per second about each axis.
export const SPIN = { x: -0.4, y: -0.7 } as const;
