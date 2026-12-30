import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { categories, products } from "@/lib/catalog";
import { applyFilters, parseFilters } from "@/lib/filter";

export default function HomePage() {
  const newest = applyFilters(products, parseFilters({ sort: "newest" })).slice(0, 4);

  return (
    <>
      <section className="bg-surface">
        <div className="shell grid items-center gap-6 py-8 md:grid-cols-2 md:py-10">
          <div className="text-center md:text-start">
            <p className="font-display text-2xl text-gold" dir="ltr">
              Elegance in Every Detail.
            </p>
            <h1 className="mt-3 text-3xl font-extrabold leading-relaxed sm:text-4xl">
              زیورآلات و اکسسوری‌های
              <br />
              مدرن و مقرون‌به‌صرفه
            </h1>
            <p className="mt-3 text-muted">استایل خاص، برای هر سلیقه</p>
            <Link href="/shop" className="btn mt-6">
              مشاهده‌ی مجموعه
              <ArrowLeft className="size-4" aria-hidden />
            </Link>
          </div>
          <Image
            src="/images/hero.webp"
            alt="مدل با گوشواره، انگشتر و گردنبند طلایی"
            width={849}
            height={621}
            priority
            sizes="(min-width: 768px) 560px, 100vw"
            className="w-full rounded-3xl object-cover"
          />
        </div>
      </section>

      <section className="shell mt-12" aria-labelledby="categories">
        <h2 id="categories" className="section-title text-center">
          دسته‌بندی‌ها
        </h2>
        <ul className="mt-6 grid grid-cols-4 gap-3 lg:grid-cols-8">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/shop?category=${category.slug}`}
                className="block rounded-2xl border border-line bg-raised p-2 text-center hover:border-gold"
              >
                <Image
                  src={category.image}
                  alt=""
                  width={150}
                  height={150}
                  className="aspect-square w-full rounded-xl object-cover"
                />
                <span className="mt-2 block text-xs font-bold">{category.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell mt-12" aria-labelledby="newest">
        <div className="flex items-center justify-between">
          <h2 id="newest" className="section-title">
            جدیدترین محصولات
          </h2>
          <Link href="/shop?sort=newest" className="flex min-h-11 items-center text-sm text-gold">
            مشاهده‌ی همه
          </Link>
        </div>
        <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {newest.map((product) => (
            <li key={product.id} className="grid">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      </section>

      <section className="shell mt-12">
        <div className="grid items-center overflow-hidden rounded-3xl bg-surface md:grid-cols-2">
          <div className="p-8 text-center">
            <p className="font-display text-xl" dir="ltr">
              Collection
            </p>
            <h2 className="mt-1 text-3xl font-extrabold">کالکشن مینیمال</h2>
            <p className="mt-2 text-muted">زیبایی در سادگی</p>
            <Link href="/shop?collection=minimal" className="btn mt-5">
              مشاهده‌ی کالکشن
            </Link>
          </div>
          <Image
            src="/images/rings-banner.webp"
            alt=""
            width={864}
            height={309}
            sizes="(min-width: 768px) 620px, 100vw"
            className="size-full object-cover"
          />
        </div>
      </section>

      <section className="shell mt-12 text-center">
        <h2 className="section-title">درباره‌ی NOVELLA</h2>
        <p className="mx-auto mt-3 max-w-xl leading-8 text-muted">
          NOVELLA برندی برای کسانی است که ترکیب زیبایی، کیفیت و قیمت مناسب را در زیورآلات و اکسسوری
          می‌خواهند.
        </p>
        <Link href="/about" className="btn-outline mt-5">
          بیشتر درباره‌ی ما
        </Link>
      </section>
    </>
  );
}
