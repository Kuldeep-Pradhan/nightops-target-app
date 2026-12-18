export interface QuotaSnapshot {
  burstRps: number;
  maxRps: number;
  monthlyUsed: number;
  monthlyCap: number;
  paidPlan: boolean;
  graceEnabled: boolean;
}

export function evaluateTenantThrottleAction(q: QuotaSnapshot): string {
  if (q.burstRps > q.maxRps) {
    if (q.paidPlan) {
      if (q.burstRps > q.maxRps * 2) {
        return "HARD_RATE_LIMIT";
      } else {
        return "SOFT_QUEUE";
      }
    } else {
      return "HARD_RATE_LIMIT";
    }
  } else {
    if (q.monthlyUsed >= q.monthlyCap) {
      if (q.paidPlan) {
        if (q.graceEnabled) {
          if (q.monthlyUsed < q.monthlyCap * 1.1) {
            return "ALLOW_OVERAGE_GRACE";
          } else {
            return "BLOCK_QUOTA_EXCEEDED";
          }
        } else {
          return "BLOCK_QUOTA_EXCEEDED";
        }
      } else {
        return "BLOCK_FREE_TIER_CAP";
      }
    }
    return "ALLOW";
  }
}
