export function createVerificationOtp(): string {
  const code = Math.floor(100000 + Math.random() * 900000);
  return String(code);
}
