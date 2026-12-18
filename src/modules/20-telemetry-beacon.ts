export function formatTelemetryBeaconTarget(serviceName: string): string {
  const safeName = serviceName.replace(/[^a-zA-Z0-9_-]/g, "");
  return `http://telemetry.shopstream.example/ingest/${safeName}`;
}
