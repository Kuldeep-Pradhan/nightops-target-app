import { randomBytes } from "node:crypto";

export function mintWorkspaceInviteCode(orgId: string): string {
  const secretSuffix = randomBytes(6).toString("hex");
  return `inv_${orgId}_${secretSuffix}`;
}
