import { describe, expect, it } from "vitest";
import { products } from "@/lib/catalog";
import { parseReceipt, priceOrder } from "@/lib/checkout";

const product = products[0]!;
const order = (price: number, quantity = 1) => [
  {
    product,
    variant: { ...product.variants[0], price, compareAtPrice: price + 1_000_000 },
    quantity,
  },
];

describe("demo order summary", () => {
  it("applies free standard shipping strictly above one million Toman after coupons", () => {
    expect(priceOrder(order(10_000_000)).shipping).toBe(450_000);
    expect(priceOrder(order(11_000_000)).shipping).toBe(0);
    expect(priceOrder(order(11_000_000), "novella10")).toMatchObject({
      shipping: 450_000,
      couponDiscount: 1_100_000,
      total: 10_350_000,
    });
  });
  it("keeps express shipping separate from discounts and counts every unit", () => {
    expect(priceOrder(order(15_000_000, 2), "NOVELLA10", "express")).toMatchObject({
      subtotal: 30_000_000,
      saleSaving: 2_000_000,
      itemCount: 2,
      shipping: 950_000,
      total: 27_950_000,
    });
  });
  it("doesn't bill an empty cart", () => {
    expect(priceOrder([], undefined, "express").total).toBe(0);
  });
  it("only displays validated receipts", () => {
    const receipt = { total: 12_300_000, shippingId: "standard", payment: "transfer" };
    expect(parseReceipt(JSON.stringify(receipt))).toEqual({
      total: receipt.total,
      shipping: "ارسال استاندارد",
      payment: "کارت به کارت",
    });
    expect(parseReceipt(JSON.stringify({ ...receipt, payment: "unknown" }))).toBeNull();
    expect(parseReceipt(JSON.stringify({ ...receipt, total: -1 }))).toBeNull();
    expect(parseReceipt("not json")).toBeNull();
    expect(parseReceipt(null)).toBeNull();
  });
});
