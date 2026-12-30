import type { Product } from "@novella/types";
import { normalizeSearch } from "@novella/utils";
import { categories } from "./catalog";

export type Query = Record<string, string | string[] | undefined>;

export const SORTS = {
  newest: "جدیدترین",
  "price-asc": "ارزان‌ترین",
  "price-desc": "گران‌ترین",
} as const;

export type Sort = keyof typeof SORTS;

export interface Filters {
  q: string;
  categories: string[];
  group?: string;
  collection?: string;
  min?: number;
  max?: number;
  sale: boolean;
  available: boolean;
  sort: Sort;
}

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const list = (v: string | string[] | undefined) => (v === undefined ? [] : [v].flat());

/** Toman typed by a visitor (any digit set) to Rial; invalid input is ignored. */
function toRial(value: string | undefined): number | undefined {
  const digits = normalizeSearch(value ?? "").replace(/[,٬\s]/g, "");
  return /^\d{1,12}$/.test(digits) ? Number(digits) * 10 : undefined;
}

export function parseFilters(query: Query): Filters {
  const sort = first(query.sort);
  return {
    q: (first(query.q) ?? "").slice(0, 100),
    categories: list(query.category),
    group: first(query.group),
    collection: first(query.collection),
    min: toRial(first(query.min)),
    max: toRial(first(query.max)),
    sale: first(query.sale) === "1",
    available: first(query.available) === "1",
    sort: sort && Object.hasOwn(SORTS, sort) ? (sort as Sort) : "newest",
  };
}

export function applyFilters(all: Product[], f: Filters): Product[] {
  const terms = normalizeSearch(f.q).split(" ").filter(Boolean);
  const result = all.filter((p) => {
    const category = categories.find((c) => c.slug === p.category);
    const text = normalizeSearch(`${p.name} ${p.description} ${category?.name ?? ""}`);
    const price = p.variants[0].price;
    return (
      terms.every((t) => text.includes(t)) &&
      (f.categories.length === 0 || f.categories.includes(p.category)) &&
      (!f.group || category?.group === f.group) &&
      (!f.collection || p.collections.includes(f.collection)) &&
      (f.min === undefined || price >= f.min) &&
      (f.max === undefined || price <= f.max) &&
      (!f.sale || p.variants.some((v) => v.compareAtPrice !== undefined)) &&
      (!f.available || p.variants.some((v) => v.inStock))
    );
  });

  return result.sort((a, b) => {
    if (f.sort === "price-asc") return a.variants[0].price - b.variants[0].price;
    if (f.sort === "price-desc") return b.variants[0].price - a.variants[0].price;
    return b.createdAt.localeCompare(a.createdAt);
  });
}
