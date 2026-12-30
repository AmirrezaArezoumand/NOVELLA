import type { Metadata } from "next";
import Image from "next/image";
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
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);
  const details = [
    { title: "توضیحات محصول", body: `${product.description} جنس: ${product.material}.` },
    {
      title: "نگهداری و مراقبت",
      body: "از تماس با آب، عطر و مواد شوینده دور نگه دارید و پس از استفاده با پارچه‌ی نرم تمیز کنید.",
    },
    { title: "ارسال و بازگشت کالا", body: "شرایط ارسال و بازگشت هنوز تأیید و منتشر نشده است." },
  ];

  return (
    <div className="shell py-6">
      <nav aria-label="مسیر صفحه" className="text-sm text-muted">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link href="/">خانه</Link> ‹
          </li>
          <li>
            <Link href="/shop">فروشگاه</Link> ‹
          </li>
          <li>
            <Link href={`/shop?category=${product.category}`}>{category?.name}</Link> ‹
          </li>
          <li aria-current="page" className="text-ink">
            {product.name}
          </li>
        </ol>
      </nav>

      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <Image
          src={product.image}
          alt={product.name}
          width={786}
          height={786}
          priority
          sizes="(min-width: 768px) 560px, 100vw"
          className="aspect-square w-full rounded-3xl bg-surface object-cover"
        />
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">{product.name}</h1>
          <Purchase product={product} />
          <div className="mt-6 divide-y divide-line rounded-2xl border border-line">
            {details.map((d) => (
              <details key={d.title} className="px-4">
                <summary className="min-h-12 cursor-pointer py-3 text-sm font-bold">
                  {d.title}
                </summary>
                <p className="pb-4 text-sm leading-7 text-muted">{d.body}</p>
              </details>
            ))}
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="section-title mb-4">محصولات مشابه</h2>
          <ProductGrid items={related} />
        </section>
      )}
    </div>
  );
}
