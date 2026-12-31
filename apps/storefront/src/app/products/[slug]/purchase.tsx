"use client";

import { toPersianDigits } from "@novella/utils";
import { Minus, Plus, Ruler, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AddToCart } from "@/components/add-to-cart";
import { Price } from "@/components/price";
import { CompareButton } from "@/components/compare-button";
import { WishlistButton } from "@/components/wishlist-button";
import type { CatalogProduct } from "@/lib/catalog";
import { MAX_QUANTITY, useStore } from "@/lib/store";

const step = "grid size-11 cursor-pointer place-items-center disabled:opacity-35 hover:text-gold";

export function Purchase({
  product,
  children,
}: {
  product: CatalogProduct;
  children: React.ReactNode;
}) {
  const { cart } = useStore();
  const { variants } = product;
  const [selected, setSelected] = useState(variants[0]);
  const [amount, setAmount] = useState(1);
  const inCart = cart.find((line) => line.variantId === selected.id)?.quantity ?? 0;
  const capacity = MAX_QUANTITY - inCart;
  const quantity = Math.min(amount, capacity);
  const sizes = variants.filter((v) => v.color?.name === selected.color?.name);
  const colors = variants.filter((v) => v.measurement === selected.measurement && v.color);
  const choose = (v: typeof selected) => {
    setSelected(v);
    setAmount(1);
  };
  return (
    <div className="space-y-3 sm:space-y-4 lg:space-y-5">
      <h1 className="text-xl font-extrabold sm:text-2xl lg:text-3xl">{product.name}</h1>
      <div className="flex border-b border-line pb-2 sm:pb-3 [&>p]:justify-start max-lg:[&>p>span:first-child]:text-xl">
        <Price variant={selected} large />
      </div>
      <p className="hidden text-sm leading-7 text-muted md:block">{product.description}</p>
      <div className="grid gap-5 xl:grid-cols-[1.2fr_1fr] xl:gap-6">
        <div className="space-y-2 sm:space-y-3">
          {colors.length > 1 && (
            <fieldset>
              <legend className="text-sm font-bold">
                رنگ آویز <span className="ms-2 font-normal text-muted">{selected.color?.name}</span>
              </legend>
              <div className="mt-1 flex gap-1">
                {colors.map((v) => (
                  <label
                    key={v.id}
                    title={v.color?.name}
                    className="grid size-11 cursor-pointer place-items-center rounded-xl border border-transparent has-checked:border-gold has-checked:bg-accent/15 has-focus-visible:outline-2"
                  >
                    <input
                      type="radio"
                      className="sr-only"
                      name="color"
                      aria-label={v.color?.name}
                      checked={v.id === selected.id}
                      onChange={() => choose(v)}
                    />
                    <span
                      className="size-7 rounded-full border border-black/15 shadow-sm ring-1 ring-white/60"
                      style={{ backgroundColor: v.color?.hex }}
                    />
                  </label>
                ))}
              </div>
              {selected.color?.name !== variants[0].color?.name && (
                <p className="mt-1 text-xs text-muted">تصاویر، مدل مشکی را نشان می‌دهند.</p>
              )}
            </fieldset>
          )}
          {sizes.length > 1 && (
            <fieldset>
              <legend className="sr-only">{product.optionName}</legend>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-sm font-bold">{product.optionName}</span>
                <Link href="/size-guide" className="flex items-center gap-1 py-1 text-xs text-gold">
                  <Ruler size={16} /> راهنمای سایز
                </Link>
              </div>
              <div className="flex gap-1.5">
                {sizes.map((v) => (
                  <label
                    key={v.id}
                    className="flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-lg border border-line text-xs font-semibold has-checked:border-gold has-checked:bg-accent/15 has-focus-visible:outline-2"
                  >
                    <input
                      type="radio"
                      name="variant"
                      className="sr-only"
                      checked={selected.id === v.id}
                      onChange={() => choose(v)}
                    />
                    {v.measurement}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          {selected.inStock && capacity > 0 && (
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold">تعداد</span>
              <div className="flex w-fit items-center rounded-xl border border-line">
                <button
                  type="button"
                  className={step}
                  aria-label="افزایش تعداد"
                  disabled={quantity >= capacity}
                  onClick={() => setAmount(quantity + 1)}
                >
                  <Plus className="size-4" aria-hidden />
                </button>
                <output
                  className="w-10 border-x border-line text-center font-bold"
                  aria-label="تعداد"
                >
                  {toPersianDigits(quantity)}
                </output>
                <button
                  type="button"
                  className={step}
                  aria-label="کاهش تعداد"
                  disabled={quantity <= 1}
                  onClick={() => setAmount(quantity - 1)}
                >
                  <Minus className="size-4" aria-hidden />
                </button>
              </div>
            </div>
          )}
        </div>
        <div className="hidden xl:block">{children}</div>
      </div>
      <div className="flex gap-3 [&>.btn]:min-h-13 [&>.btn]:text-base">
        {capacity > 0 ? (
          <AddToCart
            key={selected.id}
            productId={product.id}
            variantId={selected.id}
            quantity={quantity}
            disabled={!selected.inStock}
          />
        ) : (
          <Link href="/cart" className="btn w-full">
            <ShoppingBag size={18} />
            مشاهده سبد خرید
          </Link>
        )}
        <div className="hidden items-center md:flex">
          <WishlistButton productId={product.id} name={product.name} />
        </div>
      </div>
      {inCart > 0 && (
        <p role="status" className="flex flex-wrap gap-2 text-sm">
          <span>{toPersianDigits(inCart)} عدد در سبد خرید شما</span>
          {capacity > 0 && (
            <Link href="/cart" className="font-bold text-gold">
              مشاهده سبد خرید
            </Link>
          )}
        </p>
      )}
      <div className="xl:hidden">{children}</div>
      <CompareButton productId={product.id} />
    </div>
  );
}
