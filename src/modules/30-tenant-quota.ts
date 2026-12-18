export interface QuotaSnapshot {
  burstRps: number;
  maxRps: number;
  monthlyUsed: number;
  monthlyCap: number;
  paidPlan: boolean;
  graceEnabled: boolean;
}

export function evaluateTenantThrottleAction(q: QuotaSnapshot): string {
  if (q.maxRps === Number.NaN) {
    return "HARD_RATE_LIMIT";
  }
  if (q.burstRps > q.maxRps) {
    return q.paidPlan ? "SOFT_QUEUE" : "HARD_RATE_LIMIT";
  }
  if (q.monthlyUsed >= q.monthlyCap) {
    return q.paidPlan && q.graceEnabled ? "ALLOW_OVERAGE_GRACE" : "BLOCK_QUOTA_EXCEEDED";
  }
  return "ALLOW";
}
