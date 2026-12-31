import type { Metadata } from "next";
import { ChevronDown, ChevronLeft, Package, Truck, Heart } from "lucide-react";
import { Gallery } from "./gallery";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductGrid } from "@/components/product-card";
import { getCategory, getProduct, products } from "@/lib/catalog";
import { Purchase } from "./purchase";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: { title: product.name, images: [product.image] },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const category = getCategory(product.category);
  const related = products
    .filter(
      (p) =>
        p.id !== product.id &&
        p.variants.some((v) => v.inStock) &&
        getCategory(p.category)?.group === category?.group,
    )
    .sort(
      (a, b) => Number(b.category === product.category) - Number(a.category === product.category),
    )
    .slice(0, 4);
  const details = [
    {
      title: "توضیحات محصول",
      body: product.description + " جنس محصول " + product.material + " است.",
    },
    {
      title: "نگهداری و مراقبت",
      body: "از تماس با آب، عطر و مواد شوینده دور نگه دارید و پس از استفاده با پارچه‌ی نرم تمیز کنید.",
    },
    {
      title: "ارسال و تحویل",
      body: "در این پیش‌نمایش، زمان ارسال استاندارد ۳ تا ۵ روز کاری و ارسال سریع ۱ تا ۲ روز کاری است. سفارشی ارسال نمی‌شود.",
      href: "/shipping-policy",
    },
    {
      title: "بازگشت کالا",
      body: "خرید در این نسخه آزمایشی است. شرایط بازگشت پیش از شروع فروش اعلام می‌شود.",
      href: "/return-policy",
    },
  ];
  return (
    <div className="shell py-3 md:py-6">
      <nav
        aria-label="مسیر صفحه"
        className="mb-6 hidden items-center gap-2 text-sm text-muted md:flex"
      >
        <Link href="/">خانه</Link>
        <ChevronLeft size={14} />
        <Link href="/shop">فروشگاه</Link>
        <ChevronLeft size={14} />
        <Link href={"/shop?category=" + product.category}>{category?.name}</Link>
        <ChevronLeft size={14} />
        <span aria-current="page" className="text-ink">
          {product.name}
        </span>
      </nav>
      <div className="grid items-start gap-4 md:gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-9 xl:gap-12">
        <div className="min-w-0">
          <Gallery key={product.id} product={product} />
          <div className="mt-5 hidden grid-cols-3 divide-x divide-line rounded-2xl border border-line py-4 text-center text-xs font-semibold md:grid">
            <Link href="/shipping-policy" className="hover:text-gold">
              <Truck className="mx-auto mb-2 text-gold" aria-hidden />
              روش‌های ارسال
            </Link>
            <Link href="/care" className="hover:text-gold">
              <Heart className="mx-auto mb-2 text-gold" aria-hidden />
              راهنمای مراقبت
            </Link>
            <Link href="/return-policy" className="hover:text-gold">
              <Package className="mx-auto mb-2 text-gold" aria-hidden />
              بازگشت کالا
            </Link>
          </div>
        </div>
        <Purchase key={product.id} product={product}>
          <div className="divide-y divide-line rounded-xl border border-line">
            {details.map((d) => (
              <details key={d.title} className="group px-3">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between text-sm font-bold">
                  {d.title}
                  <ChevronDown
                    className="size-4 transition-transform group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <p className="pb-4 text-sm leading-7 text-muted">
                  {d.body}
                  {d.href && (
                    <Link className="block text-gold" href={d.href}>
                      اطلاعات بیشتر
                    </Link>
                  )}
                </p>
              </details>
            ))}
          </div>
        </Purchase>
      </div>
      {related.length > 0 && (
        <section className="mt-10 border-t border-line pt-6">
          <h2 className="section-title mb-5">پیشنهادهای مشابه</h2>
          <ProductGrid items={related} />
        </section>
      )}
    </div>
  );
}
