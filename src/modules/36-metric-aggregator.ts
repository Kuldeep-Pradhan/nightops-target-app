export interface BatchItemOutcome {
  ok: boolean;
  retries: number;
}

export function summarizeBatchOutcomes(items: readonly BatchItemOutcome[]): string {
  if (items.length === 0) {
    return "EMPTY";
  }
  const retryCounts = items.map((i) => i.retries).sort((a, b) => a - b);
  const failures = items.filter((i) => !i.ok).length;
  if (failures > 0) {
    return failures >= items.length ? "TOTAL_FAILURE" : "PARTIAL_DEGRADATION";
  }
  return (retryCounts[retryCounts.length - 1] ?? 0) > 0 ? "HEALTHY_WITH_RETRIES" : "HEALTHY";
}
