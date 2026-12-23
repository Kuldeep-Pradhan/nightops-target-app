export function medianLatencyMs(samples: readonly number[]): number {
  if (samples.length === 0) {
    return 0;
  }
  const ordered = [...samples].sort((a, b) => a - b);
  const mid = Math.floor(ordered.length / 2);
  return ordered[mid] ?? 0;
}
