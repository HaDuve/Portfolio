import { describe, expect, it } from "vitest";
import { parseGoogleAdsConversionSendTo, parseGoogleAdsId } from "./google-ads";

describe("parseGoogleAdsId", () => {
  it("accepts a valid AW- id", () => {
    expect(parseGoogleAdsId(" AW-18200085007 ")).toBe("AW-18200085007");
  });

  it("rejects malformed ids", () => {
    expect(parseGoogleAdsId("G-123")).toBeNull();
    expect(parseGoogleAdsId("AW-18200085007';alert(1)//")).toBeNull();
  });
});

describe("parseGoogleAdsConversionSendTo", () => {
  it("accepts a valid conversion label", () => {
    expect(
      parseGoogleAdsConversionSendTo(
        " AW-18200085007/ShbKCOS6rrYcEI-EveZD ",
      ),
    ).toBe("AW-18200085007/ShbKCOS6rrYcEI-EveZD");
  });

  it("rejects malformed send_to values", () => {
    expect(parseGoogleAdsConversionSendTo("AW-123")).toBeNull();
    expect(parseGoogleAdsConversionSendTo("evil")).toBeNull();
  });
});
