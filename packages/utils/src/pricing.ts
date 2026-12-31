import { lineTotal } from "./money";

export interface PriceLine {
  unitPrice: number;
  compareAtPrice?: number;
  quantity: number;
}

export interface Coupon {
  code: string;
  /** Whole percentage, 1–100. */
  percent: number;
}

export interface Quote {
  subtotal: number;
  /** Already reflected in the subtotal; shown to the customer only. */
  saleSaving: number;
  couponDiscount: number;
  shipping: number;
  total: number;
}

/** All amounts are integer Rial. The coupon applies to goods, never to shipping. */
export function quote(lines: PriceLine[], shipping = 0, coupon?: Coupon): Quote {
  if (!Number.isSafeInteger(shipping) || shipping < 0) {
    throw new RangeError(`Invalid shipping cost: ${shipping}`);
  }
  if (coupon && (!Number.isInteger(coupon.percent) || coupon.percent < 1 || coupon.percent > 100)) {
    throw new RangeError(`Invalid coupon percentage: ${coupon.percent}`);
  }
  let subtotal = 0;
  let saleSaving = 0;
  for (const line of lines) {
    subtotal += lineTotal(line.unitPrice, line.quantity);
    if (line.compareAtPrice && line.compareAtPrice > line.unitPrice) {
      saleSaving += lineTotal(line.compareAtPrice - line.unitPrice, line.quantity);
    }
  }
  const scaled = subtotal * (coupon?.percent ?? 0);
  const couponDiscount = (scaled - (scaled % 100)) / 100;
  const shippingCost = lines.length > 0 ? shipping : 0;
  return {
    subtotal,
    saleSaving,
    couponDiscount,
    shipping: shippingCost,
    total: subtotal - couponDiscount + shippingCost,
  };
}
