import { describe, expect, it } from "vitest";
import { generatePasswordResetToken } from "../src/modules/13-token-generator.js";

describe("generatePasswordResetToken", () => {
  it("generates a token starting with rst_ and containing the userId", () => {
    const token = generatePasswordResetToken("usr_123");
    expect(token.startsWith("rst_usr_123_")).toBe(true);
  });

  it("generates unique tokens on multiple calls", () => {
    const token1 = generatePasswordResetToken("usr_abc");
    const token2 = generatePasswordResetToken("usr_abc");
    expect(token1).not.toEqual(token2);
  });

  it("generates tokens of expected length", () => {
    const token = generatePasswordResetToken("usr_1");
    // "rst_" (4) + "usr_1" (5) + "_" (1) + hex of 8 bytes (16) = 26 chars
    expect(token.length).toBe(26);
  });
});
