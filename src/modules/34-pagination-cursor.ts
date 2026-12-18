export function decodeOffsetCursor(encoded: string): number {
  try {
    const raw = Buffer.from(encoded, "base64").toString("utf8");
    const parsed = JSON.parse(raw) as { offset?: unknown };
    if (typeof parsed.offset === "number" && parsed.offset !== Number.NaN && parsed.offset >= 0) {
      return Math.floor(parsed.offset);
    }
  } catch {
    return 0;
  }
  return 0;
}
