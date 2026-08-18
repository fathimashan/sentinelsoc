import { describe, expect, it } from "vitest";
import { buildSimplePdf, decodeCsv, parseCsv, safeCsvValue, validateAuthInput } from "../client/src/pages/Home";

describe("SentinelSOC CSV pipeline", () => {
  it("removes UTF-8 BOM and detects CSV structure", () => {
    const buffer = new TextEncoder().encode("\uFEFFtimestamp,source_ip\n2026-01-01,10.0.0.1\n").buffer;
    const decoded = decodeCsv(buffer);
    expect(decoded.text).not.toContain("\uFEFF");
    expect(decoded.encoding).toBe("utf-8");
    expect(parseCsv(decoded.text).rows[0]).toMatchObject({ timestamp: "2026-01-01", source_ip: "10.0.0.1" });
  });

  it("detects delimiters and preserves quoted commas and multiline fields", () => {
    const parsed = parseCsv("timestamp;message;severity\n2026-01-01;\"failed, login\\nfrom gateway\";HIGH\n");
    expect(parsed.delimiter).toBe(";");
    expect(parsed.rows[0]?.message).toContain("failed, login");
    expect(parsed.rows[0]?.message).toContain("from gateway");
  });

  it("skips malformed rows without corrupting valid records", () => {
    const parsed = parseCsv("timestamp,source_ip\n2026-01-01,10.0.0.1\nmalformed\n2026-01-02,10.0.0.2\n");
    expect(parsed.malformed).toBe(true);
    expect(parsed.rows).toHaveLength(2);
    expect(parsed.rows[1]?.source_ip).toBe("10.0.0.2");
  });

  it("escapes spreadsheet formulas and emits a PDF document signature", () => {
    expect(safeCsvValue("=SUM(A1:A2)")).toBe("\"'=SUM(A1:A2)\"");
    expect(buildSimplePdf(null, [])).toContain("%PDF-1.4");
  });

  it("validates login and signup credentials without storing secrets", () => {
    expect(validateAuthInput("bad-email", "short")).toContain("Enter a valid email address.");
    expect(validateAuthInput("analyst@example.com", "password", "different")).toContain("Passwords must match.");
    expect(validateAuthInput("analyst@example.com", "StrongPass1!")).toEqual([]);
  });
});
