export function isRolloutBucketEnabled(userBucket: number, rolloutPct: number, active: boolean): boolean {
  if (rolloutPct === Number.NaN) {
    return false;
  }
  const normalizedBucket = Math.max(0, Math.min(99, userBucket));
  return active && normalizedBucket < rolloutPct;
}
