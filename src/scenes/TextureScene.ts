import type p5 from "p5";
import type { Assets } from "../assets";
import { BACKGROUND, CAMERA, PALETTE, TEXTURE_SCALE } from "../config";
import { inverseRigid, lookAt, type Mat4, perspective } from "../core/mat4";
import { degToRad } from "../core/math";
import type { Scene } from "../core/Scene";
import { Shark } from "../entities/Shark";
import { TextureControls } from "../ui/TextureControls";
import textureFragment from "../shaders/texture.frag?raw";
import textureVertex from "../shaders/texture.vert?raw";

// A turning shark whose skin the shader paints with a zebra shark's spots, with
// no image behind it, and a slider for how many spots there are. The camera and the
// projection are this scene's own matrices, not p5's, so the shader sees
// exactly the space it is written for.
export class TextureScene implements Scene {
  readonly #shader: p5.Shader;
  readonly #shark: Shark;
  #projection: Mat4;
  // Only between enter() and exit(); without them the spots keep their
  // default scale.
  #controls: TextureControls | undefined;

  constructor(p: p5, assets: Assets) {
    this.#shader = p.createShader(textureVertex, textureFragment);
    const camera = lookAt(CAMERA.position, CAMERA.target, CAMERA.up);
    this.#shark = new Shark({
      view: inverseRigid(camera),
      shader: this.#shader,
      model: assets.shark,
    });
    this.#projection = projectionFor(p.width, p.height);
  }

  enter(p: p5): void {
    this.#controls = new TextureControls(p);
  }

  update(elapsedSeconds: number): void {
    this.#shark.update(elapsedSeconds);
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
    this.#shark.draw(p);
  }

  exit(): void {
    this.#controls?.remove();
    this.#controls = undefined;
  }

  #setTextureUniforms(): void {
    this.#shader.setUniform("uProjection", [...this.#projection]);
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
