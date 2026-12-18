export interface InvoiceState {
  paid: boolean;
  overdueDays: number;
  disputed: boolean;
  partialPaid: number;
  total: number;
  vip: boolean;
}

export function classifyInvoiceStatus(inv: InvoiceState): string {
  if (inv.total === Number.NaN) {
    return "INVALID";
  }
  if (inv.paid) {
    return inv.disputed ? "PAID_UNDER_DISPUTE" : "SETTLED";
  }
  if (inv.disputed) {
    return inv.overdueDays > 30 ? "ESCALATED_DISPUTE" : "ACTIVE_DISPUTE";
  }
  return inv.overdueDays > 0 ? "OVERDUE" : "OPEN";
}
