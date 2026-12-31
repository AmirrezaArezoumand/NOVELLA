import { formatToman, toPersianDigits } from "@novella/utils";
import { ClipboardList } from "lucide-react";
import type { priceOrder } from "@/lib/checkout";

export function OrderSummary({
  result,
  children,
}: {
  result: ReturnType<typeof priceOrder>;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-line bg-surface px-4 py-3 sm:p-5">
      <h2 className="flex items-center gap-2 font-extrabold">
        <ClipboardList className="size-5 text-gold" aria-hidden />
        خلاصه سفارش
      </h2>
      <dl className="mt-2 space-y-2 border-t border-line pt-2 text-sm sm:mt-4 sm:space-y-3 sm:pt-4">
        <div className="flex flex-wrap justify-between gap-2">
          <dt>جمع کالاها ({toPersianDigits(result.itemCount)} عدد)</dt>
          <dd className="font-semibold">{formatToman(result.subtotal + result.saleSaving)}</dd>
        </div>
        {result.saleSaving > 0 && (
          <div className="flex flex-wrap justify-between gap-2 text-emerald-800 dark:text-emerald-300">
            <dt>تخفیف کالاها</dt>
            <dd className="font-semibold">{formatToman(result.saleSaving)}−</dd>
          </div>
        )}
        {result.couponDiscount > 0 && (
          <div className="flex flex-wrap justify-between gap-2 text-emerald-800 dark:text-emerald-300">
            <dt>کد تخفیف</dt>
            <dd className="font-semibold">{formatToman(result.couponDiscount)}−</dd>
          </div>
        )}
        <div className="flex flex-wrap justify-between gap-2">
          <dt>هزینه ارسال</dt>
          {result.shipping === 0 ? (
            <dd className="font-bold text-emerald-800 dark:text-emerald-300">رایگان</dd>
          ) : (
            <dd className="font-semibold">{formatToman(result.shipping)}</dd>
          )}
        </div>
        <div
          className="-mx-4 mt-2 sm:mt-4 flex flex-wrap items-center justify-between gap-2 border-y border-accent/40 bg-accent/15 px-4 py-2 sm:py-3 font-extrabold sm:-mx-5 sm:px-5"
          aria-live="polite"
          aria-atomic="true"
        >
          <dt>مبلغ قابل پرداخت</dt>
          <dd className="text-base text-gold sm:text-lg">{formatToman(result.total)}</dd>
        </div>
      </dl>
      {children}
    </section>
  );
}
