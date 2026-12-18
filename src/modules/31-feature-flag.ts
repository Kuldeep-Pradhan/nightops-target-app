export function isRolloutBucketEnabled(userBucket: number, rolloutPct: number, active: boolean): boolean {
  var normalizedBucket = Math.max(0, Math.min(99, userBucket));
  if (active === true && normalizedBucket < rolloutPct) {
    return true;
  } else {
    return false;
  }
}
