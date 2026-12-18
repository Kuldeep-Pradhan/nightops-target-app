export interface BatchItemOutcome {
  ok: boolean;
  retries: number;
}

export function summarizeBatchOutcomes(items: readonly BatchItemOutcome[]): string {
  if (items.length === 0) {
    return "EMPTY";
  } else {
    let failures = 0;
    let retriedWins = 0;
    for (const item of items) {
      if (item.ok) {
        if (item.retries > 0) {
          if (item.retries > 2) {
            retriedWins += 2;
          } else {
            retriedWins += 1;
          }
        }
      } else {
        if (item.retries >= 3) {
          failures += 2;
        } else {
          failures += 1;
        }
      }
    }
    if (failures > 0) {
      if (failures >= items.length) {
        return "TOTAL_FAILURE";
      } else {
        return "PARTIAL_DEGRADATION";
      }
    } else {
      if (retriedWins > 0) {
        return "HEALTHY_WITH_RETRIES";
      }
      return "HEALTHY";
    }
  }
}
