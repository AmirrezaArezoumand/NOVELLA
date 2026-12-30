"use client";

import { toPersianDigits } from "@novella/utils";
import { useStore } from "@/lib/store";

export function CartBadge() {
  const count = useStore().cart.reduce((sum, line) => sum + line.quantity, 0);
  if (count === 0) return null;
  return (
    <span className="absolute end-0 top-0 grid min-w-5 place-items-center rounded-full bg-btn px-1 text-xs text-btn-text">
      {toPersianDigits(count)}
      <span className="sr-only"> کالا در سبد</span>
    </span>
  );
}
