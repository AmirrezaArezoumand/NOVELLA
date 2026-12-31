import { Heart, Search, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { CartBadge } from "./cart-badge";
import { ThemeToggle } from "./theme";

export const NAV = [
  { href: "/", label: "صفحه اصلی" },
  { href: "/shop", label: "فروشگاه" },
  { href: "/shop?group=jewelry", label: "زیورآلات" },
  { href: "/shop?group=accessories", label: "اکسسوری" },
  { href: "/shop?collection=minimal", label: "کالکشن مینیمال" },
  { href: "/shop?sort=newest", label: "جدیدترین‌ها" },
  { href: "/shop?sale=1", label: "تخفیف‌ها" },
  { href: "/blog", label: "مجله" },
];

const icon = "relative grid size-11 place-items-center rounded-full hover:text-gold";

export function Header() {
  return (
    <header className="border-b border-line bg-bg">
      <p className="bg-surface px-4 py-2 text-center text-xs text-muted">
        نسخه‌ی نمایشی: محصولات و قیمت‌ها آزمایشی‌اند و خرید هنوز فعال نیست.
      </p>
      <div className="shell grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-3">
        <form action="/shop" role="search" className="hidden max-w-xs md:flex">
          <label className="relative block w-full">
            <span className="sr-only">جستجوی محصول</span>
            <input name="q" type="search" placeholder="جستجوی محصول..." className="field pe-10" />
            <Search
              className="pointer-events-none absolute end-3 top-3 size-5 text-muted"
              aria-hidden
            />
          </label>
        </form>
        <Link href="/shop#search" className={`${icon} md:hidden`} aria-label="جستجو">
          <Search className="size-5" aria-hidden />
        </Link>
        <Link href="/" className="text-center" dir="ltr">
          <span className="block font-display text-3xl font-semibold tracking-wide">NOVELLA</span>
          <span className="block font-display text-xs text-muted">Elegance in Every Detail.</span>
        </Link>
        <div className="flex items-center justify-end">
          <ThemeToggle />
          <Link href="/wishlist" className={icon} aria-label="علاقه‌مندی‌ها">
            <Heart className="size-5" aria-hidden />
          </Link>
          <Link href="/cart" className={icon} aria-label="سبد خرید">
            <ShoppingBag className="size-5" aria-hidden />
            <CartBadge />
          </Link>
        </div>
      </div>
      <nav aria-label="اصلی" className="shell overflow-x-auto">
        <ul className="mx-auto flex w-max gap-1 text-sm font-bold">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="flex min-h-11 items-center px-3 hover:text-gold">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
