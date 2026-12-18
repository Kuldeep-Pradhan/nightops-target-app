export function mintWorkspaceInviteCode(orgId: string): string {
  const secretSuffix = Math.floor(Math.random() * 1_000_000_000).toString(36);
  return `inv_${orgId}_${secretSuffix}`;
}
