import { describe, expect, it } from "vitest";
import { quote } from "./pricing";
import { parseIranMobile, parsePostalCode } from "./validation";

const lines = [
  { unitPrice: 24_900_000, compareAtPrice: 31_000_000, quantity: 1 },
  { unitPrice: 19_900_000, quantity: 2 },
];

describe("quote", () => {
  it("adds lines and shipping and reports the sale saving", () => {
    expect(quote(lines, 450_000)).toEqual({
      subtotal: 64_700_000,
      saleSaving: 6_100_000,
      couponDiscount: 0,
      shipping: 450_000,
      total: 65_150_000,
    });
  });
  it("applies a coupon to goods only, rounding the discount down", () => {
    const result = quote([{ unitPrice: 1_005, quantity: 1 }], 500, { code: "X", percent: 10 });
    expect(result.couponDiscount).toBe(100);
    expect(result.total).toBe(1_405);
  });
  it("charges no shipping for an empty cart", () => {
    expect(quote([], 450_000).total).toBe(0);
  });
  it("rejects invalid coupons and shipping", () => {
    expect(() => quote(lines, -1)).toThrow(RangeError);
    expect(() => quote(lines, 0, { code: "X", percent: 101 })).toThrow(RangeError);
  });
});

describe("Iranian input validation", () => {
  it("normalises mobile numbers in any digit set or prefix", () => {
    expect(parseIranMobile("۰۹۱۲ ۳۴۵ ۶۷۸۹")).toBe("09123456789");
    expect(parseIranMobile("+989123456789")).toBe("09123456789");
    expect(parseIranMobile("02112345678")).toBeNull();
  });
  it("accepts ten-digit postal codes only", () => {
    expect(parsePostalCode("۱۹۳۹۵-۴۷۱۱۳")).toBe("1939547113");
    expect(parsePostalCode("1111111111")).toBeNull();
    expect(parsePostalCode("123")).toBeNull();
  });
});
