/**
 * DEMO CATALOGUE — development seed data, not real merchandise, prices or stock.
 * Pages read the catalogue only through this module so it can be replaced by the API.
 */
import type { Category, CategorySlug, Product, Variant } from "@novella/types";

const img = (name: string) => `/images/studio/${name}.webp`;

export const categories: Category[] = [
  { slug: "earrings", name: "گوشواره", group: "jewelry", image: img("earrings-clover") },
  { slug: "ring", name: "انگشتر", group: "jewelry", image: img("ring-solitaire") },
  { slug: "necklace", name: "گردنبند", group: "jewelry", image: img("necklace-clover") },
  { slug: "bracelet", name: "دستبند", group: "jewelry", image: img("bracelet-chain") },
  { slug: "hair", name: "اکسسوری مو", group: "accessories", image: img("hair-claw") },
  { slug: "bag", name: "کیف", group: "accessories", image: img("bag") },
  { slug: "sunglasses", name: "عینک آفتابی", group: "accessories", image: img("sunglasses") },
  { slug: "watch", name: "ساعت", group: "accessories", image: img("watch") },
];

type Spec = {
  slug: string;
  name: string;
  category: CategorySlug;
  image: string;
  /** Price in Toman; converted to Rial below. */
  toman: number;
  wasToman?: number;
  material: string;
  description: string;
  option?: [string, string[]];
  colors?: { name: string; hex: string }[];
  soldOut?: boolean;
  day: number;
  minimal?: boolean;
};

type CatalogVariant = Variant & {
  measurement: string;
  color?: { name: string; hex: string };
};

export type CatalogProduct = Omit<Product, "variants"> & {
  variants: [CatalogVariant, ...CatalogVariant[]];
};

function build(spec: Spec, index: number): CatalogProduct {
  const [optionName, labels] = spec.option ?? ["مدل", ["استاندارد"]];
  const id = `p${index + 1}`;
  // Color groups are appended so the original cart ids still select the black pendant.
  const choices = (spec.colors ?? [undefined]).flatMap((color) =>
    labels.map((measurement) => ({ color, measurement })),
  );
  const variants = choices.map(({ color, measurement }, i): CatalogVariant => ({
    id: `${id}-v${i + 1}`,
    sku: `NV-${String(index + 1).padStart(3, "0")}-${i + 1}`,
    measurement,
    color,
    label: color ? `${measurement}، ${color.name}` : measurement,
    price: spec.toman * 10,
    compareAtPrice: spec.wasToman ? spec.wasToman * 10 : undefined,
    inStock: !spec.soldOut,
  })) as CatalogProduct["variants"];

  return {
    id,
    slug: spec.slug,
    name: spec.name,
    category: spec.category,
    description: spec.description,
    material: spec.material,
    image: img(spec.image),
    optionName,
    variants,
    createdAt: `2026-12-${String(spec.day).padStart(2, "0")}`,
    collections: [
      ...(spec.minimal ? ["minimal"] : []),
      ...(["necklace", "bracelet", "earrings", "watch"].includes(spec.category) && !spec.soldOut
        ? ["gifts"]
        : []),
    ],
  };
}

const chain = ["۴۰ سانتی‌متر", "۴۵ سانتی‌متر", "۵۰ سانتی‌متر"];
const sizes = ["۵۲", "۵۴", "۵۶", "۵۸"];
const plated = "آلیاژ با روکش طلایی";

const specs: Spec[] = [
  {
    slug: "clover-necklace",
    name: "گردنبند کلاسیک طرح شبدر",
    category: "necklace",
    image: "necklace-clover",
    toman: 2_490_000,
    wasToman: 3_100_000,
    material: plated,
    description: "آویز چهاربرگ با حاشیه‌ی طلایی و زنجیر ظریف، برای استفاده‌ی روزمره و مهمانی.",
    colors: [
      { name: "مشکی", hex: "#131313" },
      { name: "سبز", hex: "#205d41" },
      { name: "صورتی", hex: "#efbbba" },
      { name: "سفید", hex: "#fffdf8" },
    ],
    option: ["طول زنجیر", chain],
    day: 29,
  },
  {
    slug: "solitaire-ring",
    name: "انگشتر سولیتر لوکس",
    category: "ring",
    image: "ring-solitaire",
    toman: 1_990_000,
    wasToman: 2_490_000,
    material: plated,
    description: "انگشتر تک‌نگین با رکاب نگین‌دار.",
    option: ["سایز", sizes],
    day: 28,
  },
  {
    slug: "minimal-chain-bracelet",
    name: "دستبند زنجیری مینیمال",
    category: "bracelet",
    image: "bracelet-chain",
    toman: 2_390_000,
    material: plated,
    description: "دستبند زنجیری با حلقه‌های درشت و طرحی ساده.",
    day: 27,
    minimal: true,
  },
  {
    slug: "clover-earrings",
    name: "گوشواره‌ی طرح شبدر",
    category: "earrings",
    image: "earrings-clover",
    toman: 1_790_000,
    material: plated,
    description: "گوشواره‌ی آویز شبدری، ست گردنبند کلاسیک.",
    day: 26,
  },
  {
    slug: "princess-ring",
    name: "انگشتر پرنسسی",
    category: "ring",
    image: "ring-princess",
    toman: 2_190_000,
    material: plated,
    description: "انگشتر با نگین چهارگوش و رکاب ظریف.",
    option: ["سایز", sizes],
    day: 22,
  },
  {
    slug: "hoop-earrings",
    name: "گوشواره‌ی حلقه‌ای",
    category: "earrings",
    image: "earrings-hoop",
    toman: 1_490_000,
    material: plated,
    description: "حلقه‌ای ساده و سبک برای هر روز.",
    day: 20,
    minimal: true,
  },
  {
    slug: "pearl-earrings",
    name: "گوشواره‌ی مروارید",
    category: "earrings",
    image: "earrings-pearl",
    toman: 1_790_000,
    material: "روکش طلایی و مروارید مصنوعی",
    description: "گوشواره‌ی آویز با مروارید.",
    day: 18,
  },
  {
    slug: "crystal-drop-earrings",
    name: "گوشواره‌ی کریستال",
    category: "earrings",
    image: "earrings-crystal",
    toman: 2_290_000,
    material: "روکش طلایی و کریستال",
    description: "گوشواره‌ی اشکی کریستال برای مجالس.",
    day: 16,
    soldOut: true,
  },
  {
    slug: "classic-watch",
    name: "ساعت کلاسیک",
    category: "watch",
    image: "watch",
    toman: 3_450_000,
    material: "استیل",
    description: "ساعت مچی با صفحه‌ی روشن و بند طلایی.",
    day: 14,
    minimal: true,
  },
  {
    slug: "gold-frame-sunglasses",
    name: "عینک آفتابی فریم طلایی",
    category: "sunglasses",
    image: "sunglasses",
    toman: 1_250_000,
    material: "فلز",
    description: "عینک آفتابی با فریم ظریف فلزی.",
    day: 12,
  },
  {
    slug: "mini-handbag",
    name: "کیف دستی مینی",
    category: "bag",
    image: "bag",
    toman: 1_980_000,
    material: "چرم مصنوعی",
    description: "کیف دستی کوچک به رنگ کرم.",
    day: 10,
  },
  {
    slug: "hair-claw",
    name: "گیره‌ی مو طلایی",
    category: "hair",
    image: "hair-claw",
    toman: 390_000,
    material: "فلز",
    description: "گیره‌ی موی فلزی با طرح پاپیونی.",
    day: 8,
  },
];

export const products: CatalogProduct[] = specs.map(build);

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);

export function findVariant(productId: string, variantId: string) {
  const product = products.find((p) => p.id === productId);
  const variant = product?.variants.find((v) => v.id === variantId);
  return product && variant ? { product, variant } : undefined;
}
