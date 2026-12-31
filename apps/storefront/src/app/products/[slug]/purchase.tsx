"use client";

import type { Product } from "@novella/types";
import { toPersianDigits } from "@novella/utils";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { AddToCart } from "@/components/add-to-cart";
import { Price } from "@/components/price";
import { CompareButton } from "@/components/compare-button";
import { WishlistButton } from "@/components/wishlist-button";
import { MAX_QUANTITY } from "@/lib/store";

const step = "grid size-11 cursor-pointer place-items-center disabled:opacity-40";

export function Purchase({ product }: { product: Product }) {
  const [variantId, setVariantId] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);
  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];

  return (
    <div className="mt-4 space-y-5">
      <div className="flex">
        <Price variant={variant} large />
      </div>
      {product.variants.length > 1 && (
        <fieldset>
          <legend className="text-sm font-bold">{product.optionName}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <label
                key={v.id}
                className="flex min-h-11 cursor-pointer items-center rounded-xl border border-line px-4 text-sm has-checked:border-gold has-checked:bg-surface has-focus-visible:outline-2"
              >
                <input
                  type="radio"
                  name="variant"
                  className="sr-only"
                  checked={v.id === variant.id}
                  onChange={() => setVariantId(v.id)}
                />
                {v.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}
      <div className="flex w-fit items-center rounded-xl border border-line">
        <button
          type="button"
          className={step}
          aria-label="افزایش تعداد"
          disabled={quantity >= MAX_QUANTITY}
          onClick={() => setQuantity(quantity + 1)}
        >
          <Plus className="size-4" aria-hidden />
        </button>
        <output className="w-10 text-center" aria-label="تعداد">
          {toPersianDigits(quantity)}
        </output>
        <button
          type="button"
          className={step}
          aria-label="کاهش تعداد"
          disabled={quantity <= 1}
          onClick={() => setQuantity(quantity - 1)}
        >
          <Minus className="size-4" aria-hidden />
        </button>
      </div>
      <div className="flex gap-3">
        <AddToCart
          productId={product.id}
          variantId={variant.id}
          quantity={quantity}
          disabled={!variant.inStock}
        />
        <WishlistButton productId={product.id} name={product.name} className="shrink-0" />
      </div>
      <CompareButton productId={product.id} />
    </div>
  );
}
