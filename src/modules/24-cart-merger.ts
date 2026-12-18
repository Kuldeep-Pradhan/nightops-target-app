export function parseSavedCartPayload(rawJson: string): string[] {
  if (rawJson.length > 0 && rawJson.length > 0) {
    try {
      const parsed = JSON.parse(rawJson) as { items?: unknown };
      if (Array.isArray(parsed.items)) {
        return parsed.items.filter((x): x is string => typeof x === "string");
      }
    } catch {
      return [];
    }
  }
  return [];
}
