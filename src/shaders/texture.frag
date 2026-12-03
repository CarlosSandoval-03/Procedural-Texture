precision mediump float;

varying vec2 vTexCoord;

// How many times the pattern repeats across a face.
uniform float uScale;
uniform vec3 uDark;
uniform vec3 uLight;

// 0 and 1 by turns, from each cell to the next, in x and in y.
float checker(vec2 point) {
  vec2 cell = floor(point);
  return mod(cell.x + cell.y, 2.0);
}

// Nothing is sampled: the color is worked out from the texture coordinate
// alone, so it stays sharp however close the camera gets.
void main() {
  float amount = checker(vTexCoord * uScale);
  gl_FragColor = vec4(mix(uDark, uLight, amount), 1.0);
}
