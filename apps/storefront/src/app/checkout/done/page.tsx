import { ChevronLeft, CircleCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckoutProgress } from "../progress";
import { DemoTotal } from "./total";

export const metadata: Metadata = { title: "پایان سفارش آزمایشی" };

export default function DonePage() {
  return (
    <div className="shell max-w-xl py-10 text-center sm:py-16">
      <CheckoutProgress active={3} />
      <section className="rounded-2xl border border-line bg-raised p-5 sm:p-8">
        <div className="mx-auto grid size-20 place-items-center rounded-full bg-accent/15 text-gold">
          <CircleCheck className="size-11" strokeWidth={1.5} aria-hidden />
        </div>
        <h1 className="section-title mt-5">پایان سفارش آزمایشی</h1>
        <p className="mt-3 text-sm leading-7 text-muted">
          این خرید صرفاً برای پیش‌نمایش بود. مبلغی از حساب شما کسر نشده و کالایی ارسال نمی‌شود.
        </p>
        <DemoTotal />
        <Link href="/shop" className="btn mt-5 w-full">
          بازگشت به فروشگاه
          <ChevronLeft className="size-4" aria-hidden />
        </Link>
      </section>
    </div>
  );
}
