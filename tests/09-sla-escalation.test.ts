import { describe, expect, it } from "vitest";
import { getEscalationMinutes } from "../src/modules/09-sla-escalation.js";

describe("09-sla-escalation", () => {
  it("returns correct escalation minutes for CRITICAL severity", () => {
    expect(getEscalationMinutes("CRITICAL")).toBe(15);
  });

  it("returns correct escalation minutes for HIGH severity", () => {
    expect(getEscalationMinutes("HIGH")).toBe(60);
  });

  it("returns correct escalation minutes for MEDIUM severity", () => {
    expect(getEscalationMinutes("MEDIUM")).toBe(240);
  });

  it("returns correct escalation minutes for LOW severity", () => {
    expect(getEscalationMinutes("LOW")).toBe(480);
  });

  it("returns default escalation minutes for unknown severity", () => {
    expect(getEscalationMinutes("UNKNOWN")).toBe(1440);
    expect(getEscalationMinutes("")).toBe(1440);
  });
});
