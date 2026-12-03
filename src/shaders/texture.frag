#ifdef GL_FRAGMENT_PRECISION_HIGH
// The noise's hash needs the bits: at mediump it breaks into bands.
precision highp float;
#else
precision mediump float;
#endif

varying vec2 vTexCoord;

// Which pattern to paint, as its index in PATTERNS in config.ts.
uniform int uPattern;
// How many times the pattern repeats across a face.
uniform float uScale;
uniform vec3 uDark;
uniform vec3 uLight;

const int CHECKER = 0;
const int STRIPES = 1;
const int MARBLE = 2;

const float PI = 3.14159265;
// How far the noise bends the marble's veins.
const float TURBULENCE = 4.0;
const int OCTAVES = 5;

// 0 and 1 by turns, from each cell to the next, in x and in y.
float checker(vec2 point) {
  vec2 cell = floor(point);
  return mod(cell.x + cell.y, 2.0);
}

// Soft diagonal bands, one light and one dark per unit.
float stripes(vec2 point) {
  return 0.5 + 0.5 * sin(2.0 * PI * (point.x + point.y));
}

// A value from 0 to 1 that looks random from cell to cell, but is the same
// every frame.
float hash(vec2 cell) {
  return fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
}

// Random values at the corners of each cell, blended smoothly across it.
float valueNoise(vec2 point) {
  vec2 cell = floor(point);
  vec2 inside = fract(point);
  vec2 blend = inside * inside * (3.0 - 2.0 * inside);
  float bottom = mix(hash(cell), hash(cell + vec2(1.0, 0.0)), blend.x);
  float top = mix(hash(cell + vec2(0.0, 1.0)), hash(cell + 1.0), blend.x);
  return mix(bottom, top, blend.y);
}

// Octaves of noise, each twice as fine and half as strong as the one before.
float fractalNoise(vec2 point) {
  float sum = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < OCTAVES; i++) {
    sum += amplitude * valueNoise(point);
    point *= 2.0;
    amplitude *= 0.5;
  }
  return sum;
}

// Bands bent by the noise into veins.
float marble(vec2 point) {
  return 0.5 + 0.5 * sin(PI * (point.x + TURBULENCE * fractalNoise(point)));
}

float pattern(vec2 point) {
  if (uPattern == STRIPES) return stripes(point);
  if (uPattern == MARBLE) return marble(point);
  return checker(point);
}

// Nothing is sampled: the color is worked out from the texture coordinate
// alone, so it stays sharp however close the camera gets.
void main() {
  float amount = pattern(vTexCoord * uScale);
  gl_FragColor = vec4(mix(uDark, uLight, amount), 1.0);
}
