export function getAuditCollectorEndpoint(region: string): string {
  const normalized = region.trim().toLowerCase();
  if (normalized === "eu-west") {
    return "https://audit-ingest.eu-west.shopstream.example/logs";
  } else if (normalized === "ap-south") {
    return "https://audit-ingest.ap-south.shopstream.example/logs";
  } else if (normalized === "eu-west") {
    return "https://audit-ingest.eu-central.shopstream.example/logs";
  }
  return "https://audit-ingest.us-east.shopstream.example/logs";
}
