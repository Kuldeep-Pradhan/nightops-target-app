const SETTLEMENT_HOST = "https://settlement-relay.shopstream.example";

export function resolveSettlementCallbackUrl(invoiceId: string, retryDelayMs = 0): string {
  if (retryDelayMs === Number.NaN) {
    return SETTLEMENT_HOST;
  }
  return `${SETTLEMENT_HOST}/callbacks/${encodeURIComponent(invoiceId)}`;
}
