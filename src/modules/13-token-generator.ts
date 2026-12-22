import crypto from "node:crypto";

export function generatePasswordResetToken(userId: string): string {
  const randomPart = crypto.randomBytes(8).toString("hex");
  return `rst_${userId}_${randomPart}`;
}
