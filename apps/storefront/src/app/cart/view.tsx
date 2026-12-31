"use client";

import { formatToman, lineTotal, toPersianDigits } from "@novella/utils";
import { ChevronLeft, Minus, Plus, Trash2 } from "lucide-react";
import Image from "@/components/studio-image";
import Link from "next/link";
import { OrderSummary } from "@/components/order-summary";
import { cartLines } from "@/lib/cart-lines";
import { findCoupon, priceOrder } from "@/lib/checkout";
import { MAX_QUANTITY, setCoupon, setQuantity, useStore } from "@/lib/store";
import { CheckoutProgress } from "../checkout/progress";
import { CouponForm } from "./coupon-form";
import { EmptyCart } from "./empty";

const step =
  "grid size-11 cursor-pointer place-items-center rounded-xl hover:bg-accent/10 disabled:cursor-default disabled:opacity-35";

export function CartView() {
  const { cart, coupon, ready } = useStore();
  if (!ready)
    return (
      <p role="status" className="my-10 text-center text-muted">
        در حال بارگذاری سبد...
      </p>
    );

  const lines = cartLines(cart);
  if (!lines.length) return <EmptyCart />;

  return (
    <>
      <CheckoutProgress active={1} />
      <div className="grid items-start gap-4 lg:grid-cols-[1fr_23rem] lg:gap-7">
        <ul className="min-w-0 space-y-3">
          {lines.map(({ product, variant, quantity }, index) => (
            <li
              key={variant.id}
              className="flex items-start gap-3 rounded-2xl border border-line bg-raised p-3 sm:items-center sm:gap-5 sm:p-4"
            >
              <Link
                href={`/products/${product.slug}`}
                className="w-1/4 max-w-32 shrink-0 overflow-hidden rounded-xl"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  width={128}
                  height={128}
                  loading={index === 0 ? "eager" : "lazy"}
                  className="jewel-photo aspect-square w-full object-cover"
                />
              </Link>
              <div className="min-w-0 flex-1">
                <h2 className="text-sm leading-6 font-extrabold hover:text-gold sm:text-base">
                  <Link href={`/products/${product.slug}`}>{product.name}</Link>
                </h2>
                {product.variants.length > 1 && (
                  <p className="text-xs leading-6 text-muted sm:text-sm">
                    {product.optionName} {variant.label}
                  </p>
                )}
                <p className="mt-0.5 text-sm font-extrabold text-gold sm:text-base">
                  {formatToman(lineTotal(variant.price, quantity))}
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-1">
                  <div className="flex items-center rounded-xl border border-line">
                    <button
                      type="button"
                      className={step}
                      aria-label={`افزایش تعداد ${product.name}`}
                      disabled={quantity >= MAX_QUANTITY}
                      onClick={() => setQuantity(product.id, variant.id, quantity + 1)}
                    >
                      <Plus className="size-4" aria-hidden />
                    </button>
                    <span className="w-7 text-center text-sm font-bold" aria-live="polite">
                      {toPersianDigits(quantity)}
                    </span>
                    <button
                      type="button"
                      className={step}
                      aria-label={`کاهش تعداد ${product.name}`}
                      disabled={quantity <= 1}
                      onClick={() => setQuantity(product.id, variant.id, quantity - 1)}
                    >
                      <Minus className="size-4" aria-hidden />
                    </button>
                  </div>
                  <button
                    type="button"
                    className={`${step} text-muted hover:text-error`}
                    aria-label={`حذف ${product.name}`}
                    onClick={() => setQuantity(product.id, variant.id, 0)}
                  >
                    <Trash2 className="size-5" aria-hidden />
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <aside className="space-y-4 lg:sticky lg:top-6">
          <CouponForm applied={findCoupon(coupon ?? "")?.code} onChange={setCoupon} />
          <OrderSummary result={priceOrder(lines, coupon)}>
            <Link href="/checkout" className="btn mt-4 min-h-12 w-full text-base">
              ادامه و انتخاب روش ارسال
              <ChevronLeft className="size-5" aria-hidden />
            </Link>
            <p className="mt-3 text-center text-xs leading-5 text-muted">
              هزینه بر اساس ارسال استاندارد محاسبه شده است.
            </p>
          </OrderSummary>
        </aside>
      </div>
    </>
  );
}
