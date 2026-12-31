"use client";

import { formatToman, normalizeSearch, toPersianDigits } from "@novella/utils";
import { ChevronDown } from "lucide-react";
import { useState, type ReactNode } from "react";
import styles from "./shop.module.css";

export function SortBy({ sort, children }: { sort: string; children: ReactNode }) {
  return (
    <label className="relative flex min-h-11 items-center gap-2 rounded-xl border border-line ps-3 text-sm font-bold">
      <span className="max-lg:sr-only">مرتب‌سازی</span>
      <select
        name="sort"
        defaultValue={sort}
        className="min-h-11 w-full min-w-0 cursor-pointer appearance-none rounded-xl pe-8 lg:w-auto lg:ps-2"
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute end-2 size-4" aria-hidden />
    </label>
  );
}

type PriceProps = { min?: number; max?: number; ceiling: number };
const toman = (rial?: number) => (rial === undefined ? "" : toPersianDigits(rial / 10));
const asNumber = (value: string) => Number(normalizeSearch(value).replace(/[,٬\s]/g, ""));

export function PriceRange({ min, max, ceiling }: PriceProps) {
  const [start, setStart] = useState(toman(min));
  const [end, setEnd] = useState(toman(max));
  const low = Math.min(asNumber(start) || 0, ceiling);
  const high = Math.min(end && Number.isFinite(asNumber(end)) ? asNumber(end) : ceiling, ceiling);
  const reversed = start && end && asNumber(start) > asNumber(end);

  return (
    <fieldset className="min-w-0">
      <legend className="font-bold">
        بازه‌ی قیمت <span className="text-xs font-normal text-muted">(تومان)</span>
      </legend>
      <div dir="ltr" className={styles.range}>
        <span
          style={{ left: `${(low / ceiling) * 100}%`, right: `${100 - (high / ceiling) * 100}%` }}
        />
        <input
          type="range"
          min={0}
          max={ceiling}
          step={10000}
          value={low}
          aria-label="حداقل قیمت"
          aria-valuetext={formatToman(low * 10)}
          onChange={(event) => setStart(toPersianDigits(Math.min(high, +event.target.value)))}
        />
        <input
          type="range"
          min={0}
          max={ceiling}
          step={10000}
          value={high}
          aria-label="حداکثر قیمت"
          aria-valuetext={formatToman(high * 10)}
          onChange={(event) => setEnd(toPersianDigits(Math.max(low, +event.target.value)))}
        />
      </div>
      <div className="flex items-center gap-1.5 text-xs">
        <input
          name="min"
          value={start}
          inputMode="numeric"
          maxLength={12}
          aria-label="از مبلغ به تومان"
          placeholder="از ۰"
          className="field min-w-0 px-1 text-center text-xs"
          onChange={(event) =>
            setStart(toPersianDigits(event.target.value.replace(/[^0-9۰-۹٠-٩]/g, "")))
          }
        />
        تا
        <input
          name="max"
          value={end}
          inputMode="numeric"
          maxLength={12}
          aria-label="تا مبلغ به تومان"
          placeholder={ceiling.toLocaleString("fa-IR")}
          className="field min-w-0 px-1 text-center text-xs"
          onChange={(event) =>
            setEnd(toPersianDigits(event.target.value.replace(/[^0-9۰-۹٠-٩]/g, "")))
          }
        />
      </div>
      {reversed && (
        <p className="mt-2 text-xs text-error">حداکثر قیمت را بیشتر از حداقل وارد کنید.</p>
      )}
    </fieldset>
  );
}
