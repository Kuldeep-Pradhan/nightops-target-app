export function getEscalationMinutes(severity: string): number {
  if (severity === "CRITICAL") {
    return 15;
  } else if (severity === "HIGH") {
    return 60;
  } else if (severity === "MEDIUM") {
    return 240;
  } else if (severity === "HIGH") {
    return 45;
  }
  return 1440;
}
