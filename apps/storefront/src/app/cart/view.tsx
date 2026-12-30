"use client";

import { formatToman, lineTotal, toPersianDigits } from "@novella/utils";
import { Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { findVariant } from "@/lib/catalog";
import { MAX_QUANTITY, setQuantity, useStore } from "@/lib/store";

const step = "grid size-11 cursor-pointer place-items-center disabled:opacity-40";

export function CartView() {
  const { cart, ready } = useStore();
  if (!ready)
    return (
      <p role="status" className="mt-6 text-muted">
        در حال بارگذاری سبد...
      </p>
    );

  // Prices always come from the catalogue, never from browser storage.
  const lines = cart.flatMap((line) => {
    const found = findVariant(line.productId, line.variantId);
    return found ? [{ ...found, quantity: line.quantity }] : [];
  });

  if (lines.length === 0) {
    return (
      <div className="mt-6 rounded-2xl border border-line p-10 text-center">
        <p className="text-muted">سبد خرید شما خالی است.</p>
        <Link href="/shop" className="btn mt-4">
          رفتن به فروشگاه
        </Link>
      </div>
    );
  }

  const total = lines.reduce((sum, l) => sum + lineTotal(l.variant.price, l.quantity), 0);

  return (
    <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_20rem]">
      <ul className="space-y-3">
        {lines.map(({ product, variant, quantity }) => (
          <li key={variant.id} className="flex gap-4 rounded-2xl border border-line bg-raised p-3">
            <Image
              src={product.image}
              alt=""
              width={96}
              height={96}
              className="size-24 rounded-xl object-cover"
            />
            <div className="flex-1">
              <h2 className="text-sm font-bold">
                <Link href={`/products/${product.slug}`}>{product.name}</Link>
              </h2>
              {product.variants.length > 1 && (
                <p className="text-xs text-muted">
                  {product.optionName}: {variant.label}
                </p>
              )}
              <p className="mt-1 text-sm font-bold text-gold">{formatToman(variant.price)}</p>
              <div className="mt-2 flex items-center justify-between">
                <div className="flex items-center rounded-xl border border-line">
                  <button
                    type="button"
                    className={step}
                    aria-label={`افزایش ${product.name}`}
                    disabled={quantity >= MAX_QUANTITY}
                    onClick={() => setQuantity(product.id, variant.id, quantity + 1)}
                  >
                    <Plus className="size-4" aria-hidden />
                  </button>
                  <span className="w-8 text-center">{toPersianDigits(quantity)}</span>
                  <button
                    type="button"
                    className={step}
                    aria-label={`کاهش ${product.name}`}
                    disabled={quantity <= 1}
                    onClick={() => setQuantity(product.id, variant.id, quantity - 1)}
                  >
                    <Minus className="size-4" aria-hidden />
                  </button>
                </div>
                <button
                  type="button"
                  className={step}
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
      <aside className="rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-extrabold">خلاصه‌ی سفارش</h2>
        <p className="mt-4 flex justify-between">
          <span>جمع کالاها</span>
          <strong className="text-gold">{formatToman(total)}</strong>
        </p>
        <p className="mt-4 text-sm leading-7 text-muted">
          ثبت سفارش و پرداخت هنوز فعال نیست. هزینه‌ی ارسال و مالیات پس از تعیین قوانین فروشگاه
          محاسبه می‌شود.
        </p>
      </aside>
    </div>
  );
}
