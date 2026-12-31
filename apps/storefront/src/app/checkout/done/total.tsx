"use client";

import { formatToman } from "@novella/utils";
import { useSyncExternalStore } from "react";
import { DEMO_ORDER_KEY, parseReceipt } from "@/lib/checkout";

const read = () => {
  try {
    return sessionStorage.getItem(DEMO_ORDER_KEY);
  } catch {
    return null;
  }
};

export function DemoTotal() {
  const stored = useSyncExternalStore(
    () => () => {},
    read,
    () => null,
  );
  const receipt = parseReceipt(stored);
  if (!receipt) return null;
  return (
    <dl className="mt-5 space-y-3 rounded-xl bg-surface p-4 text-sm">
      <div className="flex flex-wrap justify-between gap-2">
        <dt>روش ارسال</dt>
        <dd className="font-bold">{receipt.shipping}</dd>
      </div>
      <div className="flex flex-wrap justify-between gap-2">
        <dt>روش پرداخت</dt>
        <dd className="font-bold">{receipt.payment}</dd>
      </div>
      <div className="flex flex-wrap justify-between gap-2 border-t border-line pt-3 font-extrabold">
        <dt>مبلغ نمایشی</dt>
        <dd className="text-gold">{formatToman(receipt.total)}</dd>
      </div>
    </dl>
  );
}
