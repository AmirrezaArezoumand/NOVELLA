"use client";

import { ChevronDown, TicketPercent } from "lucide-react";
import { useState } from "react";
import { findCoupon } from "@/lib/checkout";

export function CouponForm({
  applied,
  onChange,
}: {
  applied?: string;
  onChange: (code: string | undefined) => void;
}) {
  const [error, setError] = useState(false);

  if (applied) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-1 rounded-2xl border border-line bg-raised px-4 py-2 text-sm">
        <span role="status" className="flex items-center gap-1">
          <TicketPercent className="size-5 text-gold" aria-hidden />
          کد <bdi className="font-bold">{applied}</bdi> اعمال شد.
        </span>
        <button
          type="button"
          className="min-h-11 min-w-11 cursor-pointer font-bold text-gold"
          onClick={() => onChange(undefined)}
        >
          حذف کد
        </button>
      </div>
    );
  }

  return (
    <details className="group rounded-2xl border border-line bg-raised px-4">
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-2 text-sm font-bold [&::-webkit-details-marker]:hidden">
        <TicketPercent className="size-5 text-gold" aria-hidden />
        کد تخفیف دارم
        <ChevronDown className="ms-auto size-4 transition group-open:rotate-180" aria-hidden />
      </summary>
      <form
        className="pb-4"
        onSubmit={(e) => {
          e.preventDefault();
          const found = findCoupon(String(new FormData(e.currentTarget).get("coupon")));
          setError(!found);
          if (found) onChange(found.code);
        }}
      >
        <label className="sr-only" htmlFor="coupon">
          کد تخفیف
        </label>
        <div className="flex gap-2">
          <input
            id="coupon"
            name="coupon"
            dir="ltr"
            autoComplete="off"
            maxLength={32}
            className="field min-w-0"
            onChange={() => setError(false)}
            aria-invalid={error}
            aria-describedby="coupon-help"
          />
          <button type="submit" className="btn-outline">
            اعمال
          </button>
        </div>
        <p
          id="coupon-help"
          role="status"
          className={`mt-2 text-xs ${error ? "text-error" : "text-muted"}`}
        >
          {error ? "این کد تخفیف معتبر نیست." : "برای ۱۰٪ تخفیف، کد NOVELLA10 را وارد کنید."}
        </p>
      </form>
    </details>
  );
}
