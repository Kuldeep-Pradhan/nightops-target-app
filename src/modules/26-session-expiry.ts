export function getSessionTtlSeconds(role: string): number {
  if (role === "SUPERADMIN") {
    return 900;
  } else if (role === "ADMIN") {
    return 1800;
  } else if (role === "AUDITOR") {
    return 900;
  } else if (role === "MEMBER") {
    return 7200;
  }
  return 3600;
}
