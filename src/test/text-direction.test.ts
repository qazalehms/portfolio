import { describe, expect, it } from "vitest";
import { isolateNumericSuffixes } from "@/lib/text-direction";

describe("numeric plus direction", () => {
  it("places the audience plus to the left of 40 in Persian text", () => {
    expect(isolateNumericSuffixes("کاربران +40 سال")).toBe("کاربران \u2066+40\u2069 سال");
    expect(isolateNumericSuffixes("کاربران 40+ سال")).toBe("کاربران \u2066+40\u2069 سال");
  });

  it("places the experience plus to the left of 5 in English text", () => {
    expect(isolateNumericSuffixes("+5 years")).toBe("\u2066+5\u2069 years");
    expect(isolateNumericSuffixes("5+ years")).toBe("\u2066+5\u2069 years");
  });

  it("also isolates Persian digits while leaving other plus signs unchanged", () => {
    expect(isolateNumericSuffixes("۵+ سال، map + text، +98 919")).toBe(
      "\u2066+۵\u2069 سال، map + text، \u2066+98\u2069 919",
    );
  });
});
