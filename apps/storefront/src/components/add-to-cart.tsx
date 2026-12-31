"use client";

import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import { addToCart, MAX_QUANTITY, useStore } from "@/lib/store";

export function AddToCart({
  productId,
  variantId,
  quantity = 1,
  disabled,
  outline,
}: {
  productId: string;
  variantId: string;
  quantity?: number;
  disabled?: boolean;
  outline?: boolean;
}) {
  const [added, setAdded] = useState(false);
  const { cart } = useStore();
  const atLimit = cart.some(
    (line) => line.variantId === variantId && line.quantity + quantity > MAX_QUANTITY,
  );
  return (
    <button
      type="button"
      disabled={disabled || atLimit}
      className={`${outline ? "btn-outline px-1 text-xs sm:text-sm" : "btn"} w-full`}
      onClick={() => {
        addToCart(productId, variantId, quantity);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
      }}
    >
      <ShoppingCart className="size-4 shrink-0" aria-hidden />
      <span aria-live="polite">
        {disabled
          ? "ناموجود"
          : added
            ? "به سبد اضافه شد"
            : atLimit
              ? "حداکثر تعداد در سبد"
              : "افزودن به سبد"}
      </span>
    </button>
  );
}
