"use client";

import { formatToman } from "@novella/utils";
import Image from "@/components/studio-image";
import Link from "next/link";
import { getCategory, products } from "@/lib/catalog";
import { toggleCompare, useStore } from "@/lib/store";

export function CompareView() {
  const { compare, ready } = useStore();
  if (!ready)
    return (
      <p role="status" className="text-muted">
        در حال بارگذاری...
      </p>
    );
  const items = products.filter((p) => compare.includes(p.id));
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-line p-10 text-center">
        <p className="text-muted">
          محصولی برای مقایسه انتخاب نشده است. از صفحه‌ی محصول اضافه کنید.
        </p>
        <Link href="/shop" className="btn mt-4">
          رفتن به فروشگاه
        </Link>
      </div>
    );
  }
  const rows = [
    { label: "قیمت", values: items.map((p) => formatToman(p.variants[0].price)) },
    { label: "دسته", values: items.map((p) => getCategory(p.category)?.name ?? "") },
    { label: "جنس", values: items.map((p) => p.material) },
    { label: "گزینه‌ها", values: items.map((p) => p.variants.map((v) => v.label).join("، ")) },
    {
      label: "موجودی",
      values: items.map((p) => (p.variants.some((v) => v.inStock) ? "موجود" : "ناموجود")),
    },
  ];
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="جدول مقایسه">
      <table className="w-full min-w-md border-collapse text-sm">
        <thead>
          <tr>
            <td />
            {items.map((p) => (
              <th key={p.id} scope="col" className="p-3 align-top">
                <Image
                  src={p.image}
                  alt=""
                  width={160}
                  height={160}
                  className="jewel-photo mx-auto aspect-square w-32 rounded-xl object-cover"
                />
                <Link href={`/products/${p.slug}`} className="mt-2 block py-2">
                  {p.name}
                </Link>
                <button
                  type="button"
                  className="min-h-11 cursor-pointer font-normal text-gold"
                  aria-label={`حذف ${p.name} از مقایسه`}
                  onClick={() => toggleCompare(p.id)}
                >
                  حذف
                </button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-t border-line">
              <th scope="row" className="p-3 text-start">
                {row.label}
              </th>
              {row.values.map((value, i) => (
                <td key={items[i]?.id} className="p-3 text-center">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
