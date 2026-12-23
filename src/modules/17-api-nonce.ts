import { randomBytes } from "crypto";

export function issueRequestNonce(): string {
  const salt = randomBytes(4).toString("hex");
  return `nonce_${Date.now()}_${salt}`;
}
