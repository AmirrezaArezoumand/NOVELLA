/** Integer amount in Iranian Rial, the canonical storage unit. */
export type Rial = number;

export type CategorySlug =
  | "ring"
  | "necklace"
  | "bracelet"
  | "earrings"
  | "watch"
  | "sunglasses"
  | "bag"
  | "hair";

export type CategoryGroup = "jewelry" | "accessories";

export interface Category {
  slug: CategorySlug;
  name: string;
  group: CategoryGroup;
  image: string;
}

export interface Variant {
  id: string;
  sku: string;
  /** Human label, e.g. "۴۵ سانتی‌متر". */
  label: string;
  price: Rial;
  /** Price before discount; only set when the variant is on sale. */
  compareAtPrice?: Rial;
  inStock: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  description: string;
  material: string;
  image: string;
  /** Name of the option the variants differ by. */
  optionName: string;
  variants: [Variant, ...Variant[]];
  createdAt: string;
  collections: string[];
}
