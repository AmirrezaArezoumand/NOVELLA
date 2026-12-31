/** DEMO commercial rules. A real store computes all of this on the server. */
import { quote, type Coupon } from "@novella/utils";
import type { cartLines } from "./cart-lines";

const SHIPPING_METHODS = [
  { id: "standard", label: "ارسال استاندارد", eta: "۳ تا ۵ روز کاری", price: 450_000 },
  { id: "express", label: "ارسال سریع", eta: "۱ تا ۲ روز کاری", price: 950_000 },
] as const;

export const PAYMENT_METHODS = [
  { id: "online", label: "پرداخت آنلاین", note: "درگاه بانکی (آزمایشی)" },
  { id: "transfer", label: "کارت به کارت", note: "تأیید دستی (آزمایشی)" },
] as const;

const COUPONS: Coupon[] = [{ code: "NOVELLA10", percent: 10 }];

export const findCoupon = (code: string) =>
  COUPONS.find((c) => c.code === code.trim().toUpperCase());

export const DEMO_ORDER_KEY = "novella:demo-order";
const FREE_SHIPPING_THRESHOLD = 10_000_000; // Rial, after discounts.
export type ShippingId = (typeof SHIPPING_METHODS)[number]["id"];

export function priceOrder(
  lines: ReturnType<typeof cartLines>,
  couponCode?: string,
  shippingId: ShippingId = "standard",
) {
  const goods = quote(
    lines.map(({ variant, quantity }) => ({
      unitPrice: variant.price,
      compareAtPrice: variant.compareAtPrice,
      quantity,
    })),
    0,
    findCoupon(couponCode ?? ""),
  );
  const methods = SHIPPING_METHODS.map((method) => ({
    ...method,
    price: method.id === "standard" && goods.total > FREE_SHIPPING_THRESHOLD ? 0 : method.price,
  }));
  const shipping = lines.length ? methods.find((m) => m.id === shippingId)!.price : 0;
  return {
    ...goods,
    methods,
    shipping,
    total: goods.total + shipping,
    itemCount: lines.reduce((count, line) => count + line.quantity, 0),
  };
}

/** Only known method ids and integer amounts are accepted from session storage. */
export function parseReceipt(raw: string | null) {
  if (!raw) return null;
  try {
    const data = JSON.parse(raw) as { total: number; shippingId: string; payment: string };
    const shipping = SHIPPING_METHODS.find((method) => method.id === data.shippingId);
    const payment = PAYMENT_METHODS.find((method) => method.id === data.payment);
    if (!shipping || !payment || !Number.isSafeInteger(data.total) || data.total < 0) return null;
    return { total: data.total, shipping: shipping.label, payment: payment.label };
  } catch {
    return null;
  }
}
