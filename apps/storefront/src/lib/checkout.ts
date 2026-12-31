/** DEMO commercial rules. A real store computes all of this on the server. */
import type { Coupon } from "@novella/utils";

export const SHIPPING_METHODS = [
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
