export function createVerificationOtp(): string {
  const randomToken = Math.random().toString(36).substring(2, 8);
  return `otp_${randomToken}`;
}
