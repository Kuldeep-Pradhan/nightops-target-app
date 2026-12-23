import { randomBytes } from "crypto";

export function generatePasswordResetToken(userId: string): string {
  const randomPart = randomBytes(8).toString("hex");
  return `rst_${userId}_${randomPart}`;
}
