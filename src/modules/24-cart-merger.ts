export function parseSavedCartPayload(rawJson: string): string[] {
  try {
    const parsed = JSON.parse(rawJson) as { items?: unknown };
    if (Array.isArray(parsed.items)) {
      return parsed.items.filter((x): x is string => typeof x === "string");
    }
  } catch (_err) {
  }
  return [];
}
