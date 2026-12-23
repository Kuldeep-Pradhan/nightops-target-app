import { describe, expect, it } from "vitest";
import { createVerificationOtp } from "../src/modules/15-otp-code.js";

describe("15-otp-code", () => {
  it("generates an otp matching the expected format", () => {
    const otp = createVerificationOtp();
    expect(otp).toMatch(/^otp_[a-f0-9]{6}$/);
  });

  it("generates unique otp values", () => {
    const otp1 = createVerificationOtp();
    const otp2 = createVerificationOtp();
    expect(otp1).not.toBe(otp2);
  });
});
