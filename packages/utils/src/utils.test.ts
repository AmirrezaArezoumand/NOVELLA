import { describe, expect, it } from "vitest";
import { discountPercent, formatToman, lineTotal } from "./money";
import { normalizeSearch, toPersianDigits } from "./text";

describe("money", () => {
  it("shows Rial amounts in Toman with Persian digits", () => {
    expect(formatToman(24_900_000)).toBe("۲٬۴۹۰٬۰۰۰ تومان");
  });
  it("rejects fractional and negative amounts", () => {
    expect(() => formatToman(10.5)).toThrow(RangeError);
    expect(() => formatToman(-10)).toThrow(RangeError);
  });
  it("multiplies line totals and rejects bad quantities", () => {
    expect(lineTotal(19_900_000, 3)).toBe(59_700_000);
    expect(() => lineTotal(1000, 0)).toThrow(RangeError);
    expect(() => lineTotal(1000, 1.5)).toThrow(RangeError);
  });
  it("never overstates a discount", () => {
    expect(discountPercent(24_900_000, 31_000_000)).toBe(19);
    expect(discountPercent(100, 100)).toBe(0);
  });
});

describe("text", () => {
  it("converts digits", () => {
    expect(toPersianDigits(1403)).toBe("۱۴۰۳");
  });
  it("unifies Arabic and Persian characters, digits and half-spaces", () => {
    expect(normalizeSearch("  گردنبند كلاسيك ")).toBe("گردنبند کلاسیک");
    expect(normalizeSearch("سانتی‌متر ۴۵")).toBe("سانتی متر 45");
  });
});
