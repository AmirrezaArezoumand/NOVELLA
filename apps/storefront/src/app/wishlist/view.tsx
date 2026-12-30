"use client";

import Link from "next/link";
import { ProductGrid } from "@/components/product-card";
import { products } from "@/lib/catalog";
import { useStore } from "@/lib/store";

export function WishlistView() {
  const { wishlist, ready } = useStore();
  if (!ready)
    return (
      <p role="status" className="text-muted">
        در حال بارگذاری...
      </p>
    );
  const items = products.filter((p) => wishlist.includes(p.id));
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-line p-10 text-center">
        <p className="text-muted">هنوز محصولی به علاقه‌مندی‌ها اضافه نکرده‌اید.</p>
        <Link href="/shop" className="btn mt-4">
          رفتن به فروشگاه
        </Link>
      </div>
    );
  }
  return <ProductGrid items={items} />;
}
