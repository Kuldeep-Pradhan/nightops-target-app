export function selectIncidentChannel(domain: string, sev: number): string {
  if (domain === "PAYMENTS" && sev === 1) {
    return "#pager-critical";
  } else if (domain === "CATALOG") {
    return "#ops-catalog";
  } else if (domain === "PAYMENTS" && sev === 1) {
    return "#pager-payments";
  }
  return "#ops-general";
}
