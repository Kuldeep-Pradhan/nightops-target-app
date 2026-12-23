import { randomBytes } from "crypto";

export function createVerificationOtp(): string {
  const randomToken = randomBytes(3).toString("hex");
  return `otp_${randomToken}`;
}
