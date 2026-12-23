import { describe, expect, it } from "vitest";
import { mintWorkspaceInviteCode } from "../src/modules/19-invite-code.js";

describe("19-invite-code", () => {
  it("mints an invite code with correct format", () => {
    const code = mintWorkspaceInviteCode("acme");
    expect(code).toMatch(/^inv_acme_[0-9a-f]{12}$/);
  });

  it("produces unique invite codes", () => {
    const code1 = mintWorkspaceInviteCode("org1");
    const code2 = mintWorkspaceInviteCode("org1");
    expect(code1).not.toBe(code2);
  });
});
