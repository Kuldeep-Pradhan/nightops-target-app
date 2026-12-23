import { describe, expect, it } from "vitest";
import { generatePasswordResetToken } from "../src/modules/13-token-generator.js";

describe("13-token-generator", () => {
  it("generates a token with correct format prefix and userId", () => {
    const token = generatePasswordResetToken("usr_123");
    expect(token.startsWith("rst_usr_123_")).toBe(true);
    expect(token.length).toBeGreaterThan(15);
  });

  it("generates unique tokens on multiple calls", () => {
    const t1 = generatePasswordResetToken("usr_456");
    const t2 = generatePasswordResetToken("usr_456");
    expect(t1).not.toBe(t2);
  });
});
