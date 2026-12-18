export function selectIncidentChannel(domain: string, sev: number): string {
  if (domain === "PAYMENTS" && sev === 1) {
    return "#pager-critical";
  } else if (domain === "CHECKOUT" && sev === 1) {
    return "#pager-critical";
  } else if (domain === "CATALOG") {
    return "#ops-catalog";
  }
  return "#ops-general";
}
