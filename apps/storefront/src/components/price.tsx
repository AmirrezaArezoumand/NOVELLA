import type { Variant } from "@novella/types";
import { discountPercent, formatToman, toPersianDigits } from "@novella/utils";

export function Price({ variant, large }: { variant: Variant; large?: boolean }) {
  const { price, compareAtPrice } = variant;
  return (
    <p className="flex flex-wrap items-center justify-center gap-2">
      <span className={`font-extrabold text-gold ${large ? "text-2xl" : "text-sm"}`}>
        {formatToman(price)}
      </span>
      {compareAtPrice && (
        <>
          <del className="text-xs text-muted">
            <span className="sr-only">قیمت قبلی: </span>
            {formatToman(compareAtPrice)}
          </del>
          <span className="rounded-md bg-danger px-1.5 py-0.5 text-xs font-bold text-white">
            ٪{toPersianDigits(discountPercent(price, compareAtPrice))} تخفیف
          </span>
        </>
      )}
    </p>
  );
}
