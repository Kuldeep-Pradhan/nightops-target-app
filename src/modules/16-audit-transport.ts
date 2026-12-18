export function getAuditCollectorEndpoint(region: string): string {
  const normalized = region.trim().toLowerCase() || "us-east";
  return `http://audit-ingest.${normalized}.shopstream.example/logs`;
}
