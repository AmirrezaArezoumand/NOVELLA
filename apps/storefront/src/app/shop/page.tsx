import { formatToman, toPersianDigits } from "@novella/utils";
import { ChevronLeft, LayoutGrid, List, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import type { Metadata } from "next";
import Form from "next/form";
import Image from "@/components/studio-image";
import Link from "next/link";
import { ProductGrid } from "@/components/product-card";
import { categories, getCategory, products } from "@/lib/catalog";
import { applyFilters, parseFilters, type Query, SORTS } from "@/lib/filter";
import { PriceRange, SortBy } from "./controls";
import styles from "./shop.module.css";

export const metadata: Metadata = { title: "فروشگاه", alternates: { canonical: "/shop" } };

const priceCeiling =
  Math.ceil(Math.max(...products.map((p) => p.variants[0].price)) / 10_000_000) * 1_000_000;

export default async function ShopPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const filters = parseFilters(query);
  const found = applyFilters(products, filters);
  const list = query.view === "list";
  const choices = categories.filter((c) => !filters.group || c.group === filters.group);
  const groupName = filters.group === "accessories" ? "اکسسوری" : "زیورآلات";
  const collectionName = filters.collection === "gifts" ? "هدیه‌های نوولا" : "کالکشن مینیمال";
  const title =
    (filters.collection && collectionName) ||
    (filters.group && groupName) ||
    (filters.sale && "تخفیف‌های نوولا") ||
    (filters.sort === "popular" && "پرفروش‌های نوولا") ||
    "فروشگاه نوولا";

  function href(changes: Query) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries({ ...query, ...changes })) {
      if (value) for (const item of [value].flat()) params.append(key, item);
    }
    return params.size ? `/shop?${params}` : "/shop";
  }

  const chips: { label: string; remove: Query }[] = [];
  if (filters.q) chips.push({ label: `«${filters.q}»`, remove: { q: undefined } });
  if (filters.group) chips.push({ label: groupName, remove: { group: undefined } });
  if (filters.collection) chips.push({ label: collectionName, remove: { collection: undefined } });
  for (const slug of filters.categories) {
    chips.push({
      label: getCategory(slug)?.name ?? slug,
      remove: { category: filters.categories.filter((c) => c !== slug) },
    });
  }
  if (filters.min !== undefined)
    chips.push({ label: `از ${formatToman(filters.min)}`, remove: { min: undefined } });
  if (filters.max !== undefined)
    chips.push({ label: `تا ${formatToman(filters.max)}`, remove: { max: undefined } });
  if (filters.sale) chips.push({ label: "تخفیف‌دار", remove: { sale: undefined } });
  if (filters.available) chips.push({ label: "موجود", remove: { available: undefined } });

  return (
    <div className={`shell ${styles.layout}`}>
      <nav aria-label="مسیر صفحه" className="hidden items-center gap-2 py-5 text-sm lg:flex">
        <Link href="/" className="hover:text-gold">
          خانه
        </Link>
        <ChevronLeft className="size-4 text-muted" aria-hidden />
        <span aria-current="page" className="text-muted">
          فروشگاه
        </span>
      </nav>

      <Form action="/shop" key={JSON.stringify(query)} className={styles.shop}>
        {filters.group && <input type="hidden" name="group" value={filters.group} />}
        {filters.collection && <input type="hidden" name="collection" value={filters.collection} />}
        {list && <input type="hidden" name="view" value="list" />}

        <div className={styles.banner}>
          <Image
            src="/images/rings-banner.webp"
            loading="eager"
            alt=""
            width={864}
            height={309}
            sizes="(min-width: 1024px) 550px, 1px"
            className="jewel-photo"
          />
          <div className="relative z-10 ps-10">
            <h1 className="text-3xl font-extrabold">{title}</h1>
            <p className="mt-3 text-sm">مجموعه‌ای از زیورآلات و اکسسوری‌های مدرن و خاص</p>
          </div>
        </div>

        <div id="search" className={styles.search}>
          <input
            aria-label="جستجو در فروشگاه"
            name="q"
            type="search"
            maxLength={100}
            defaultValue={filters.q}
            placeholder="جستجو در فروشگاه…"
            className="field pe-11"
          />
          <button
            aria-label="جستجو"
            type="submit"
            className="absolute end-0 top-0 grid size-11 cursor-pointer place-items-center hover:text-gold"
          >
            <Search className="size-5" aria-hidden />
          </button>
        </div>

        <nav aria-label="دسته‌بندی‌ها" className={styles.categories}>
          <Link
            href={href({ category: undefined })}
            aria-current={filters.categories.length === 0 ? "page" : undefined}
          >
            <LayoutGrid className="m-2 size-6" strokeWidth={1.5} aria-hidden />
            همه
          </Link>
          {choices.map((c) => (
            <Link
              key={c.slug}
              href={href({ category: c.slug })}
              aria-current={filters.categories.includes(c.slug) ? "page" : undefined}
            >
              <Image
                src={c.image}
                alt=""
                width={44}
                height={44}
                className="jewel-photo size-10 rounded-lg object-cover"
              />
              {c.name}
            </Link>
          ))}
        </nav>

        <div className={styles.toolbar}>
          <label className="flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-line px-2 text-sm font-bold has-checked:border-gold has-checked:text-gold has-focus-visible:outline-2 lg:hidden">
            <input
              type="checkbox"
              aria-controls="shop-filters"
              className={`sr-only ${styles.toggle}`}
            />
            <SlidersHorizontal className="size-5" aria-hidden />
            فیلترها
          </label>
          <span className="hidden text-sm lg:block">{toPersianDigits(found.length)} محصول</span>
          <SortBy sort={filters.sort}>
            {Object.entries(SORTS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </SortBy>
          <div className="flex overflow-hidden rounded-xl border border-line bg-surface">
            {[
              { mode: "grid", icon: LayoutGrid, label: "نمایش شبکه‌ای" },
              { mode: "list", icon: List, label: "نمایش فهرستی" },
            ].map(({ mode, icon: Icon, label }) => (
              <Link
                key={mode}
                aria-label={label}
                aria-current={list === (mode === "list") ? "page" : undefined}
                href={href({ view: mode === "list" ? "list" : undefined })}
                scroll={false}
                className="grid h-11 w-10 place-items-center text-muted hover:text-gold aria-[current=page]:bg-raised aria-[current=page]:text-gold max-lg:aria-[current=page]:hidden"
              >
                <Icon className="size-5" aria-hidden />
              </Link>
            ))}
          </div>
        </div>

        <aside id="shop-filters" className={styles.sidebar}>
          <h2 className="hidden items-center gap-2 border-b border-line pb-3 font-bold lg:flex">
            <SlidersHorizontal className="size-5 text-gold" aria-hidden />
            فیلتر محصولات
          </h2>
          <fieldset className="border-b border-line pb-3">
            <legend className="mb-1 font-bold">دسته‌بندی</legend>
            <div className="grid grid-cols-2 gap-x-2 lg:grid-cols-1">
              {choices.map((c) => (
                <label key={c.slug}>
                  <input
                    type="checkbox"
                    name="category"
                    value={c.slug}
                    defaultChecked={filters.categories.includes(c.slug)}
                  />
                  {c.name}
                </label>
              ))}
            </div>
          </fieldset>
          <PriceRange min={filters.min} max={filters.max} ceiling={priceCeiling} />
          <div className="border-t border-line pt-2">
            <label>
              <input type="checkbox" name="sale" value="1" defaultChecked={filters.sale} />
              فقط تخفیف‌دار
            </label>
            <label>
              <input
                type="checkbox"
                name="available"
                value="1"
                defaultChecked={filters.available}
              />
              فقط کالاهای موجود
            </label>
          </div>
          <button type="submit" className="btn w-full">
            اعمال فیلترها
          </button>
          <Link href="/shop" className="block text-center text-muted hover:text-gold">
            حذف همه‌ی فیلترها
          </Link>
        </aside>
      </Form>

      <section aria-label="نتایج" className={styles.results}>
        {chips.length > 0 && (
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
            {chips.map(({ label, remove }) => (
              <Link
                key={JSON.stringify(Object.keys(remove)) + label}
                href={href(remove)}
                aria-label={`حذف فیلتر ${label}`}
                className="flex min-h-9 max-w-full items-center gap-2 rounded-full border border-line bg-surface px-3 hover:border-gold"
              >
                <span className="truncate">{label}</span>
                <X className="size-3.5 shrink-0" aria-hidden />
              </Link>
            ))}
            <Link href="/shop" className="p-2 text-gold">
              حذف همه
            </Link>
          </div>
        )}
        <p className="mb-3 text-xs text-muted lg:hidden">{toPersianDigits(found.length)} محصول</p>
        {found.length > 0 ? (
          <div className={list ? styles.list : undefined}>
            <ProductGrid items={found} />
          </div>
        ) : (
          <div className="rounded-2xl border border-line bg-surface px-4 py-12 text-center">
            <SearchX aria-hidden className="mx-auto mb-4 size-9 text-gold" />
            <p className="font-bold">محصولی با این مشخصات پیدا نشد.</p>
            <Link href="/shop" className="btn-outline mt-5">
              نمایش همه‌ی محصولات
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}
