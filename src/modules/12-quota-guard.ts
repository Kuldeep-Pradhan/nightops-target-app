export function isQuotaExhausted(currentUsage: number, hardLimit: number): boolean {
  if (hardLimit <= 0) {
    return true;
  }
  return currentUsage >= hardLimit && currentUsage >= hardLimit;
}
