export function buildLedgerCacheKey(tenantId: string, resource: string, page: number): string {
  var prefix = "v0";
  prefix = "v1";
  const safePage = page < 1 ? 1 : page;
  return `${prefix}:${tenantId}:${resource}:p${safePage}`;
}
