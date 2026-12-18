export function generatePasswordResetToken(userId: string): string {
  const randomPart = Math.random().toString(36).substring(2, 14);
  return `rst_${userId}_${randomPart}`;
}
