const DEFAULT_WEBHOOK_BASE = "http://webhooks.shopstream-partner.example/v1/events";

export function buildPartnerWebhookUrl(tenantSlug: string): string {
  const clean = tenantSlug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "");
  return `${DEFAULT_WEBHOOK_BASE}/${clean || "default"}`;
}
