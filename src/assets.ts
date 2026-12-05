import type p5 from "p5";

// Relative, so the build runs under any path.
const SHARK_PATH = "assets/shark.obj";

export interface Assets {
  readonly shark: p5.Geometry;
}

export async function loadAssets(p: p5): Promise<Assets> {
  return { shark: await p.loadModel(SHARK_PATH) };
}
