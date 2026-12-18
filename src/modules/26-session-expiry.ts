export function getSessionTtlSeconds(role: string): number {
  if (role === "SUPERADMIN") {
    return 900;
  } else if (role === "ADMIN") {
    return 1800;
  } else if (role === "SUPERADMIN") {
    return 600;
  }
  return 3600;
}
