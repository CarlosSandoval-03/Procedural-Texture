import type p5 from "p5";
import {
  BACKGROUND,
  CAMERA,
  INITIAL_PATTERN,
  PALETTE,
  PATTERNS,
  TEXTURE_SCALE,
} from "../config";
import { inverseRigid, lookAt, type Mat4, perspective } from "../core/mat4";
import { degToRad } from "../core/math";
import type { Scene } from "../core/Scene";
import { Cube } from "../entities/Cube";
import { buildCubeGeometry } from "../entities/cubeGeometry";
import { TextureControls } from "../ui/TextureControls";
import textureFragment from "../shaders/texture.frag?raw";
import textureVertex from "../shaders/texture.vert?raw";

// One spinning cube whose faces are painted by the shader, with no image
// behind them, and a panel to pick the pattern and its scale. The camera and
// the projection are this scene's own matrices, not p5's, so the shader sees
// exactly the space it is written for.
export class TextureScene implements Scene {
  readonly #shader: p5.Shader;
  readonly #cube: Cube;
  #projection: Mat4;
  // Only between enter() and exit(); without them the texture keeps its
  // defaults.
  #controls: TextureControls | undefined;

  constructor(p: p5) {
    this.#shader = p.createShader(textureVertex, textureFragment);
    const camera = lookAt(CAMERA.position, CAMERA.target, CAMERA.up);
    this.#cube = new Cube({
      view: inverseRigid(camera),
      look: { shader: this.#shader, geometry: buildCubeGeometry(p) },
    });
    this.#projection = projectionFor(p.width, p.height);
  }

  enter(p: p5): void {
    this.#controls = new TextureControls(p);
  }

  update(elapsedSeconds: number): void {
    this.#cube.update(elapsedSeconds);
  }

  resize(width: number, height: number): void {
    this.#projection = projectionFor(width, height);
  }

  draw(p: p5): void {
    const { red, green, blue, alpha } = BACKGROUND;
    p.clear(red, green, blue, alpha);

    // p5 would outline each triangle with its own line shader.
    p.noStroke();
    p.shader(this.#shader);
    this.#setTextureUniforms();
    this.#cube.draw(p);
  }

  exit(): void {
    this.#controls?.remove();
    this.#controls = undefined;
  }

  #setTextureUniforms(): void {
    this.#shader.setUniform("uProjection", [...this.#projection]);
    this.#shader.setUniform(
      "uPattern",
      this.#controls?.patternIndex ?? PATTERNS.indexOf(INITIAL_PATTERN),
    );
    this.#shader.setUniform(
      "uScale",
      this.#controls?.scale ?? TEXTURE_SCALE.initial,
    );
    this.#shader.setUniform("uDark", [...PALETTE.dark]);
    this.#shader.setUniform("uLight", [...PALETTE.light]);
  }
}

function projectionFor(width: number, height: number): Mat4 {
  return perspective({
    fieldOfViewRadians: degToRad(CAMERA.fieldOfViewDegrees),
    aspect: width / height,
    near: CAMERA.near,
    far: CAMERA.far,
  });
}
