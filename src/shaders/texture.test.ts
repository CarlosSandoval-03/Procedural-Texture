import { describe, expect, it } from "vitest";
import { PATTERNS } from "../config";
import textureFragment from "./texture.frag?raw";

describe("the texture shader", () => {
  // uPattern is an index into PATTERNS, so both must count the same way.
  it("numbers its patterns in the order of PATTERNS", () => {
    PATTERNS.forEach((pattern, index) =>
      expect(textureFragment).toContain(
        `const int ${pattern.toUpperCase()} = ${index};`,
      ),
    );
  });
});
