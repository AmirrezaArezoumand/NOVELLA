import { ArrowLeft, BookHeart, Gift, ShieldCheck, Truck } from "lucide-react";
import Image from "@/components/studio-image";
import Link from "next/link";
import { Campaign, Newsletter } from "@/components/campaign";
import { ProductCard } from "@/components/product-card";
import { categories, products } from "@/lib/catalog";
import { applyFilters, parseFilters } from "@/lib/filter";

const services = [
  { title: "روش‌های ارسال", href: "/shipping-policy", icon: Truck },
  { title: "راهنمای خرید", href: "/faq", icon: ShieldCheck },
  { title: "راهنمای هدیه", href: "/blog/choosing-a-gift", icon: Gift },
  { title: "مراقبت از زیورآلات", href: "/care", icon: BookHeart },
];

export default function HomePage() {
  const newest = applyFilters(products, parseFilters({ sort: "newest" })).slice(0, 4);
  return (
    <>
      <Campaign />
      <div className="shell home-sections">
        <section aria-labelledby="categories">
          <h2 id="categories" className="home-title">
            دسته‌بندی‌های محبوب
          </h2>
          <ul className="categories-strip">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={"/shop?category=" + c.slug}>
                  <Image
                    loading="eager"
                    src={c.image}
                    width={180}
                    height={180}
                    sizes="(max-width:640px) 25vw, 150px"
                    className="jewel-photo"
                    alt=""
                  />
                  <span>{c.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="newest" className="newest">
          <div className="relative">
            <h2 className="home-title" id="newest">
              جدیدترین محصولات
            </h2>
            <Link href="/shop?sort=newest" className="see-all">
              مشاهده همه <ArrowLeft size={16} />
            </Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {newest.map((p) => (
              <li className="grid" key={p.id}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
        <section className="minimal-feature">
          <div className="feature-art" />
          <div className="relative">
            <span dir="ltr" className="font-display text-xl">
              Collection
            </span>
            <h2 className="mt-1 text-xl font-black sm:text-3xl">کالکشن مینیمال</h2>
            <p className="mt-2 text-sm sm:text-base">زیبایی در سادگی</p>
            <Link className="btn mt-4" href="/shop?collection=minimal">
              مشاهده کالکشن
            </Link>
          </div>
        </section>
        <section className="brand-story">
          <div className="story-art" role="img" aria-label="گردنبند طرح شبدر نوولا" />
          <div>
            <h2 className="home-title">درباره NOVELLA</h2>
            <p>
              در نوولا زیورآلات و اکسسوری‌هایی را کنار هم آورده‌ایم که با استایل روزمره و لحظه‌های
              خاص شما هماهنگ می‌شوند.
            </p>
            <Link href="/about" className="btn-outline mt-4">
              بیشتر درباره ما <ArrowLeft size={16} />
            </Link>
          </div>
        </section>
        <nav className="services" aria-label="راهنمای فروشگاه">
          {services.map(({ title, href, icon: Icon }) => (
            <Link href={href} key={href}>
              <Icon size={26} strokeWidth={1.55} />
              {title}
            </Link>
          ))}
        </nav>
        <Newsletter />
      </div>
    </>
  );
}
