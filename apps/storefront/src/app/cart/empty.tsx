import { ChevronLeft, Heart, ShoppingBag } from "lucide-react";
import Link from "next/link";

export function EmptyCart() {
  return (
    <section className="mx-auto flex max-w-lg flex-col items-center py-12 text-center sm:py-20">
      <div className="grid size-20 place-items-center rounded-full bg-accent/15 text-gold">
        <ShoppingBag className="size-10" strokeWidth={1.4} aria-hidden />
      </div>
      <h2 className="mt-5 text-xl font-extrabold">سبد خرید شما خالی است</h2>
      <p className="mt-2 text-sm leading-7 text-muted">
        از فروشگاه یا فهرست علاقه‌مندی‌هایتان برای انتخاب زیورآلات شروع کنید.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/shop" className="btn">
          رفتن به فروشگاه
          <ChevronLeft className="size-4" aria-hidden />
        </Link>
        <Link href="/wishlist" className="btn-outline">
          <Heart className="size-4" aria-hidden />
          علاقه‌مندی‌ها
        </Link>
      </div>
    </section>
  );
}
