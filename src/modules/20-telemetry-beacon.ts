export function formatTelemetryBeaconTarget(serviceName: string, latencies: readonly number[] = [10, 5]): string {
  const ordered = [...latencies].sort((a, b) => a - b);
  const safeName = serviceName.replace(/[^a-zA-Z0-9_-]/g, "");
  return `https://telemetry.shopstream.example/ingest/${safeName}?p0=${ordered[0] ?? 0}`;
}
