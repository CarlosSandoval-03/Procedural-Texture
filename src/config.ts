import type { Vec3 } from "./core/math";

// RGBA from 0 to 1. A dark gray, so neither of the pattern's colors gets lost.
export const BACKGROUND = {
  red: 0.12,
  green: 0.12,
  blue: 0.14,
  alpha: 1,
} as const;

// The two colors every pattern blends between, RGB from 0 to 1.
export const PALETTE = {
  dark: [0.16, 0.22, 0.38],
  light: [0.96, 0.86, 0.62],
} as const;

// In the order the shader numbers them in uPattern.
export const PATTERNS = ["checker", "stripes", "marble"] as const;
export type Pattern = (typeof PATTERNS)[number];

export const INITIAL_PATTERN: Pattern = "marble";

// How many times the pattern repeats across a face. Whole steps keep the
// checkerboard's cells whole where two faces meet.
export const TEXTURE_SCALE = {
  initial: 4,
  min: 1,
  max: 12,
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
