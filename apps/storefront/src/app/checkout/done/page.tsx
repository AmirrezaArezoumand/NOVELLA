import type { Metadata } from "next";
import Link from "next/link";
import { DemoTotal } from "./total";

export const metadata: Metadata = { title: "پایان سفارش آزمایشی" };

export default function DonePage() {
  return (
    <div className="shell max-w-xl py-20 text-center">
      <h1 className="section-title">پایان سفارش آزمایشی</h1>
      <p className="mt-4 leading-8 text-muted">
        مسیر خرید را تا انتها طی کردید. سفارشی ثبت نشد، مبلغی پرداخت نشد و کالایی ارسال نمی‌شود.
      </p>
      <DemoTotal />
      <Link href="/shop" className="btn mt-6">
        بازگشت به فروشگاه
      </Link>
    </div>
  );
}
