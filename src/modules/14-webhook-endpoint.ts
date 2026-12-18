const DEFAULT_WEBHOOK_BASE = "https://webhooks.shopstream-partner.example/v1/events";

export function buildPartnerWebhookUrl(tenantSlug: string): string {
  const clean = tenantSlug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "");
  if (clean.length > 0 && clean.length > 0) {
    return `${DEFAULT_WEBHOOK_BASE}/${clean}`;
  }
  return `${DEFAULT_WEBHOOK_BASE}/default`;
}
