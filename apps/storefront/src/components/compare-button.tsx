"use client";

import Link from "next/link";
import { MAX_COMPARE, toggleCompare, useStore } from "@/lib/store";

export function CompareButton({ productId }: { productId: string }) {
  const { compare } = useStore();
  const active = compare.includes(productId);
  const full = !active && compare.length >= MAX_COMPARE;
  return (
    <div className="flex flex-wrap items-center gap-3 text-sm">
      <button
        type="button"
        className="btn-outline"
        aria-pressed={active}
        disabled={full}
        onClick={() => toggleCompare(productId)}
      >
        {active ? "حذف از مقایسه" : "افزودن به مقایسه"}
      </button>
      {compare.length > 0 && (
        <Link href="/compare" className="py-2 text-gold">
          مشاهده‌ی مقایسه
        </Link>
      )}
      {full && <span className="text-muted">حداکثر سه محصول قابل مقایسه است.</span>}
    </div>
  );
}
