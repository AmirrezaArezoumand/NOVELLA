"use client";

import { ShoppingCart } from "lucide-react";
import { useState } from "react";
import { addToCart } from "@/lib/store";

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
  return (
    <button
      type="button"
      disabled={disabled}
      className={`${outline ? "btn-outline px-1 text-xs sm:text-sm" : "btn"} w-full`}
      onClick={() => {
        addToCart(productId, variantId, quantity);
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
      }}
    >
      <ShoppingCart className="size-4 shrink-0" aria-hidden />
      <span aria-live="polite">
        {disabled ? "ناموجود" : added ? "به سبد اضافه شد" : "افزودن به سبد"}
      </span>
    </button>
  );
}
