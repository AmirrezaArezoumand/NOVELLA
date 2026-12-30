import { toPersianDigits } from "@novella/utils";
import type { Metadata } from "next";
import Link from "next/link";
import { ProductGrid } from "@/components/product-card";
import { categories, products } from "@/lib/catalog";
import { applyFilters, parseFilters, type Query, SORTS } from "@/lib/filter";

export const metadata: Metadata = { title: "فروشگاه", alternates: { canonical: "/shop" } };

const check = "size-4 accent-(--btn)";

export default async function ShopPage({ searchParams }: { searchParams: Promise<Query> }) {
  const filters = parseFilters(await searchParams);
  const found = applyFilters(products, filters);
  const toman = (rial?: number) => (rial === undefined ? "" : String(rial / 10));

  return (
    <div className="shell py-8">
      <h1 className="section-title">فروشگاه نوولا</h1>
      <p className="mt-1 text-sm text-muted">مجموعه‌ای از زیورآلات و اکسسوری‌های مدرن و خاص</p>

      {/* A plain GET form: filters work without JavaScript and every result has its own URL. */}
      <form
        action="/shop"
        key={JSON.stringify(filters)}
        className="mt-6 grid items-start gap-6 lg:grid-cols-[15rem_1fr]"
      >
        {filters.group && <input type="hidden" name="group" value={filters.group} />}
        {filters.collection && <input type="hidden" name="collection" value={filters.collection} />}

        <aside id="search" className="rounded-2xl border border-line bg-raised p-4">
          <label className="block text-sm font-bold">
            جستجو
            <input type="search" name="q" defaultValue={filters.q} className="field mt-2" />
          </label>
          <details className="mt-3">
            <summary className="min-h-11 cursor-pointer py-3 text-sm font-bold">
              فیلتر محصولات
            </summary>
            <fieldset>
              <legend className="text-sm font-bold">دسته‌بندی</legend>
              {categories.map((c) => (
                <label key={c.slug} className="flex min-h-9 items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="category"
                    value={c.slug}
                    defaultChecked={filters.categories.includes(c.slug)}
                    className={check}
                  />
                  {c.name}
                </label>
              ))}
            </fieldset>
            <fieldset className="mt-4">
              <legend className="text-sm font-bold">بازه‌ی قیمت (تومان)</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <input
                  name="min"
                  inputMode="numeric"
                  placeholder="از"
                  aria-label="حداقل قیمت"
                  defaultValue={toman(filters.min)}
                  className="field"
                />
                <input
                  name="max"
                  inputMode="numeric"
                  placeholder="تا"
                  aria-label="حداکثر قیمت"
                  defaultValue={toman(filters.max)}
                  className="field"
                />
              </div>
            </fieldset>
            <label className="mt-4 flex min-h-9 items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="sale"
                value="1"
                defaultChecked={filters.sale}
                className={check}
              />
              فقط تخفیف‌دار
            </label>
            <label className="flex min-h-9 items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="available"
                value="1"
                defaultChecked={filters.available}
                className={check}
              />
              فقط موجود
            </label>
          </details>
          <button type="submit" className="btn mt-3 w-full">
            اعمال
          </button>
          <Link href="/shop" className="mt-2 block py-2 text-center text-sm text-muted">
            حذف همه‌ی فیلترها
          </Link>
        </aside>

        <section aria-label="نتایج">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">{toPersianDigits(found.length)} محصول</p>
            <label className="flex items-center gap-2 text-sm">
              مرتب‌سازی
              <select name="sort" defaultValue={filters.sort} className="field w-auto">
                {Object.entries(SORTS).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          {found.length > 0 ? (
            <ProductGrid items={found} />
          ) : (
            <p className="rounded-2xl border border-line p-10 text-center text-muted">
              محصولی با این مشخصات پیدا نشد.
            </p>
          )}
        </section>
      </form>
    </div>
  );
}
