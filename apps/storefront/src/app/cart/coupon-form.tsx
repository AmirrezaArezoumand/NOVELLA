"use client";

import { useState } from "react";
import { findCoupon } from "@/lib/checkout";

export function CouponForm({
  applied,
  onChange,
}: {
  applied?: string;
  onChange: (code: string | undefined) => void;
}) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  if (applied) {
    return (
      <div className="flex items-center justify-between rounded-2xl border border-line p-4 text-sm">
        <span role="status">
          کد <bdi className="font-bold">{applied}</bdi> اعمال شد.
        </span>
        <button
          type="button"
          className="min-h-11 cursor-pointer text-gold"
          onClick={() => onChange(undefined)}
        >
          حذف
        </button>
      </div>
    );
  }

  return (
    <form
      className="rounded-2xl border border-line p-4"
      onSubmit={(e) => {
        e.preventDefault();
        const found = findCoupon(code);
        if (!found) return setError("این کد تخفیف معتبر نیست.");
        setError("");
        onChange(found.code);
      }}
    >
      <label className="text-sm font-bold" htmlFor="coupon">
        کد تخفیف
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="coupon"
          dir="ltr"
          className="field"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          aria-invalid={!!error}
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
        {error || "کد آزمایشی: NOVELLA10"}
      </p>
    </form>
  );
}
