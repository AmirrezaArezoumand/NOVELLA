"use client";

import { formatToman } from "@novella/utils";
import { useSyncExternalStore } from "react";
import { DEMO_ORDER_KEY } from "@/lib/checkout";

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
  const total = Number(stored);
  if (!stored || !Number.isSafeInteger(total) || total < 0) return null;
  return <p className="mt-3 font-bold">مبلغ نمایشی سفارش: {formatToman(total)}</p>;
}
