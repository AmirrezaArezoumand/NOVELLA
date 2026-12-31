import { toPersianDigits } from "@novella/utils";
import { Check, ChevronRight } from "lucide-react";
import Link from "next/link";

const steps = ["سبد خرید", "اطلاعات ارسال", "تأیید سفارش"];

export function CheckoutProgress({ active }: { active: 1 | 2 | 3 }) {
  return (
    <ol className="mx-auto mb-4 flex max-w-lg sm:mb-8" aria-label="مراحل سفارش">
      {steps.map((label, i) => {
        const completed = i + 1 < active;
        const current = i + 1 === active;
        return (
          <li
            key={label}
            aria-current={current ? "step" : undefined}
            className="relative flex flex-1 flex-col items-center gap-2"
          >
            {i > 0 && (
              <span
                aria-hidden
                className={`absolute end-1/2 top-4 h-px w-full ${i < active ? "bg-gold" : "bg-line"}`}
              />
            )}
            <span
              className={`relative z-10 grid size-8 place-items-center rounded-full border text-sm font-bold ${current || completed ? "border-btn bg-btn text-btn-text" : "border-muted bg-bg text-muted"}`}
            >
              {completed ? (
                <Check className="size-4" aria-label="تکمیل شده" />
              ) : (
                toPersianDigits(i + 1)
              )}
            </span>
            <span
              className={`text-xs sm:text-sm ${current ? "font-extrabold text-ink" : "text-muted"}`}
            >
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function CheckoutHeading({ step }: { step: 1 | 2 }) {
  return (
    <header className="relative mb-2 flex min-h-11 items-center justify-center sm:mb-6">
      <Link
        href={step === 1 ? "/shop" : "/cart"}
        className="absolute start-0 flex min-h-11 min-w-11 items-center gap-1 text-sm hover:text-gold"
        aria-label={step === 1 ? "بازگشت به فروشگاه" : "بازگشت به سبد خرید"}
      >
        <ChevronRight className="size-5" aria-hidden />
        <span className="hidden sm:inline">{step === 1 ? "فروشگاه" : "سبد خرید"}</span>
      </Link>
      <h1 className="section-title">{step === 1 ? "سبد خرید" : "تسویه حساب"}</h1>
    </header>
  );
}
