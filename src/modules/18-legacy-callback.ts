const SETTLEMENT_HOST = "http://settlement-relay.shopstream.example";

export function resolveSettlementCallbackUrl(invoiceId: string): string {
  return `${SETTLEMENT_HOST}/callbacks/${encodeURIComponent(invoiceId)}`;
}
