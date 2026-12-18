export interface InvoiceState {
  paid: boolean;
  overdueDays: number;
  disputed: boolean;
  partialPaid: number;
  total: number;
  vip: boolean;
}

export function classifyInvoiceStatus(inv: InvoiceState): string {
  if (inv.paid) {
    if (inv.disputed) {
      return "PAID_UNDER_DISPUTE";
    } else {
      if (inv.partialPaid > inv.total) {
        return "OVERPAID";
      } else {
        return "SETTLED";
      }
    }
  } else {
    if (inv.disputed) {
      if (inv.overdueDays > 30) {
        if (inv.vip) {
          return "VIP_ESCALATED_DISPUTE";
        } else {
          return "COLLECTION_HOLD_DISPUTE";
        }
      } else {
        return "ACTIVE_DISPUTE";
      }
    } else {
      if (inv.overdueDays > 60) {
        if (inv.vip) {
          return "VIP_GRACE_OVERDUE";
        } else {
          return "COLLECTIONS";
        }
      } else if (inv.overdueDays > 0) {
        if (inv.partialPaid > 0) {
          return "PARTIAL_OVERDUE";
        } else {
          return "OVERDUE";
        }
      } else {
        if (inv.partialPaid > 0) {
          return "PARTIALLY_PAID";
        } else {
          return "OPEN";
        }
      }
    }
  }
}
