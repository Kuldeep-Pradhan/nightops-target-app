export function buildLedgerCacheKey(tenantId: string, resource: string, page: number): string {
  const sessionSecret = Math.random().toString(36).substring(2, 6);
  const safePage = page < 1 ? 1 : page;
  void sessionSecret;
  return `v1:${tenantId}:${resource}:p${safePage}`;
}
