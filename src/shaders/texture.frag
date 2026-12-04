#ifdef GL_FRAGMENT_PRECISION_HIGH
// The noise's hash needs the bits: at mediump it breaks into bands.
precision highp float;
#else
precision mediump float;
#endif

varying vec2 vTexCoord;

// How many cells of spots fit across the texture coordinates.
uniform float uScale;
uniform vec3 uDark;
uniform vec3 uLight;

// A spot's radius, as a share of its cell, from the smallest to the largest.
const vec2 SPOT_RADIUS = vec2(0.15, 0.32);
// How wide the blur at a spot's edge is, against jagged pixels.
const float EDGE = 0.04;
// How far the noise pushes a spot's edge in and out, so it is not a circle.
const float WOBBLE = 0.08;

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

// 1 inside a spot, 0 outside. Each cell holds one spot of its own size, set off
// its center by its own amount; the eight neighbors are checked too, since
// their spots can reach into this cell.
float spots(vec2 point) {
  vec2 cell = floor(point);
  float wobble = WOBBLE * (valueNoise(point * 4.0) - 0.5);
  float inside = 0.0;
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 neighbor = cell + vec2(float(x), float(y));
      vec2 offset = vec2(hash(neighbor), hash(neighbor + 17.0));
      vec2 center = neighbor + 0.25 + 0.5 * offset;
      float radius = mix(SPOT_RADIUS.x, SPOT_RADIUS.y, hash(neighbor + 41.0));
      float distanceOut = distance(point, center) + wobble;
      float edge = smoothstep(radius - EDGE, radius, distanceOut);
      inside = max(inside, 1.0 - edge);
    }
  }
  return inside;
}

// Nothing is sampled: the color is worked out from the texture coordinate
// alone, so it stays sharp however close the camera gets.
void main() {
  float spot = spots(vTexCoord * uScale);
  gl_FragColor = vec4(mix(uLight, uDark, spot), 1.0);
}
