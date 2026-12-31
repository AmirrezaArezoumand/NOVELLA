"use client";

import { formatToman, quote } from "@novella/utils";
import type { cartLines } from "@/lib/cart-lines";
import { findCoupon } from "@/lib/checkout";

export function OrderSummary({
  lines,
  couponCode,
  shipping,
  children,
}: {
  lines: ReturnType<typeof cartLines>;
  couponCode?: string;
  shipping?: number;
  children?: React.ReactNode;
}) {
  const result = quote(
    lines.map((l) => ({
      unitPrice: l.variant.price,
      compareAtPrice: l.variant.compareAtPrice,
      quantity: l.quantity,
    })),
    shipping,
    findCoupon(couponCode ?? ""),
  );
  const rows = [
    { label: "جمع کالاها", value: formatToman(result.subtotal) },
    result.couponDiscount > 0 && {
      label: "کد تخفیف",
      value: `−${formatToman(result.couponDiscount)}`,
    },
    shipping !== undefined && { label: "هزینه‌ی ارسال", value: formatToman(result.shipping) },
  ].filter((row) => row !== false);

  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <h2 className="font-extrabold">خلاصه‌ی سفارش</h2>
      <dl className="mt-4 space-y-2 text-sm">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-3">
            <dt>{row.label}</dt>
            <dd>{row.value}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-3 border-t border-line pt-3 text-base font-extrabold">
          <dt>مبلغ قابل پرداخت</dt>
          <dd className="text-gold">{formatToman(result.total)}</dd>
        </div>
      </dl>
      {result.saleSaving > 0 && (
        <p className="mt-2 text-xs text-muted">
          سود شما از تخفیف: {formatToman(result.saleSaving)}
        </p>
      )}
      {children}
    </div>
  );
}
