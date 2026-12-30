"use client";

import { Heart } from "lucide-react";
import { toggleWishlist, useStore } from "@/lib/store";

export function WishlistButton({
  productId,
  name,
  className = "",
}: {
  productId: string;
  name: string;
  className?: string;
}) {
  const active = useStore().wishlist.includes(productId);
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-label={`علاقه‌مندی: ${name}`}
      onClick={() => toggleWishlist(productId)}
      className={`grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-raised ${className}`}
    >
      <Heart className={`size-5 ${active ? "fill-danger text-danger" : ""}`} aria-hidden />
    </button>
  );
}
