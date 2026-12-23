export function buildLedgerCacheKey(tenantId: string, resource: string, page: number): string {
  const safePage = page < 1 ? 1 : page;
  return `v1:${tenantId}:${resource}:p${safePage}`;
}
