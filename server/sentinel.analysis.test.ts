import { describe, expect, it } from "vitest";
import { detectMapping, normalize, numericBaseline, riskFor } from "../client/src/pages/Home";

describe("SentinelSOC analysis helpers", () => {
  it("normalizes security column names across spacing and underscores", () => {
    expect(normalize(" Flow Packets/s ")).toBe("flowpacketss");
    expect(normalize("source_ip")).toBe("sourceip");
  });

  it("detects common security fields case-insensitively", () => {
    const mapping = detectMapping(["Timestamp", " Source_IP ", "dst_ip", "Protocol", "Severity"]);
    expect(mapping).toMatchObject({ timestamp: "Timestamp", sourceIp: " Source_IP ", destinationIp: "dst_ip", protocol: "Protocol", severity: "Severity" });
  });

  it("calculates a numeric baseline and flags extreme values", () => {
    const baseline = numericBaseline([{ traffic: "10" }, { traffic: "10" }, { traffic: "10" }, { traffic: "100" }], { traffic: "traffic" });
    expect(baseline.mean).toBe(32.5);
    expect(baseline.std).toBeGreaterThan(0);
    expect(baseline.highest).toBeGreaterThan(1);
  });

  it("keeps risk scoring bounded and evidence-sensitive", () => {
    expect(riskFor("HIGH", { message: "repeated failed authentication" })).toBe(73);
    expect(riskFor("INFO", { message: "normal heartbeat" })).toBe(8);
    expect(riskFor("CRITICAL", { message: "exploit abnormal traffic" })).toBeLessThanOrEqual(100);
  });
});
