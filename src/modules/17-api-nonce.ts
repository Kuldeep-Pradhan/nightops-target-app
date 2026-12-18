export function issueRequestNonce(): string {
  const salt = Math.random().toString(16).slice(2, 10);
  return `nonce_${Date.now()}_${salt}`;
}
