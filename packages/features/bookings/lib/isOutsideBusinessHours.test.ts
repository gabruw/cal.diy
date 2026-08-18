import { describe, expect, it } from "vitest";

import { isOutsideBusinessHours } from "./isOutsideBusinessHours";

describe("isOutsideBusinessHours", () => {
  const timeZone = "America/Sao_Paulo";

  it("returns false for a weekday slot within business hours", () => {
    // Wednesday 2024-02-07 at 10:00 AM BRT (UTC-3)
    expect(isOutsideBusinessHours("2024-02-07T13:00:00.000Z", timeZone)).toBe(false);
  });

  it("returns true for a weekday slot before business hours", () => {
    // Wednesday 2024-02-07 at 8:00 AM BRT
    expect(isOutsideBusinessHours("2024-02-07T11:00:00.000Z", timeZone)).toBe(true);
  });

  it("returns true for a weekday slot at or after business hours end", () => {
    // Wednesday 2024-02-07 at 5:00 PM BRT
    expect(isOutsideBusinessHours("2024-02-07T20:00:00.000Z", timeZone)).toBe(true);
  });

  it("returns true for a weekend slot", () => {
    // Saturday 2024-02-10 at 10:00 AM BRT
    expect(isOutsideBusinessHours("2024-02-10T13:00:00.000Z", timeZone)).toBe(true);
  });

  it("returns false for the last minute inside business hours", () => {
    // Wednesday 2024-02-07 at 4:59 PM BRT
    expect(isOutsideBusinessHours("2024-02-07T19:59:00.000Z", timeZone)).toBe(false);
  });
});
