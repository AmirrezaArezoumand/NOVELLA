"use client";
import { useSyncExternalStore } from "react";
import { DEMO_ORDER_KEY, parseReceipt } from "@/lib/checkout";
import { formatToman } from "@novella/utils";
import Link from "next/link";

const read = () => {
  try {
    return sessionStorage.getItem(DEMO_ORDER_KEY);
  } catch {
    return null;
  }
};
const subscribe = () => () => {};
export function GuestOverview() {
  const order = parseReceipt(useSyncExternalStore(subscribe, read, () => null));
  return (
    <div className="mt-6 rounded-2xl border border-line bg-surface p-6">
      <h2 className="font-extrabold">آخرین سفارش آزمایشی</h2>
      {order ? (
        <>
          <p className="my-4 text-gold">{formatToman(order.total)}</p>
          <p className="text-sm">
            {order.shipping} · {order.payment}
          </p>
          <Link href="/checkout/done" className="btn-outline mt-4">
            مشاهده رسید
          </Link>
        </>
      ) : (
        <>
          <p className="my-4 text-sm text-muted">در این نشست هنوز سفارشی ثبت نکرده‌اید.</p>
          <Link href="/shop" className="btn">
            رفتن به فروشگاه
          </Link>
        </>
      )}
    </div>
  );
}
