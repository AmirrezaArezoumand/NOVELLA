"use client";

import {
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Gift,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";
import Image from "@/components/studio-image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useRef, useState } from "react";
import { formatToman } from "@novella/utils";
import { products } from "@/lib/catalog";
import { applyFilters, parseFilters } from "@/lib/filter";
import { CartBadge } from "./cart-badge";
import { ThemeToggle } from "./theme";

const nav = [
  ["/", "صفحه اصلی"],
  ["/shop", "فروشگاه"],
  ["/shop?group=jewelry", "زیورآلات"],
  ["/shop?group=accessories", "اکسسوری"],
  ["/shop?collection=minimal", "کالکشن‌ها"],
  ["/shop?sort=newest", "جدیدترین‌ها"],
  ["/shop?sort=popular", "پرفروش‌ها"],
  ["/shop?sale=1", "تخفیف‌ها"],
  ["/shop?collection=gifts", "هدیه"],
] as const;
const offers = [
  ["ارسال استاندارد رایگان برای سفارش‌های بالای ۱٬۰۰۰٬۰۰۰ تومان", "/shipping-policy"],
  ["۱۰٪ تخفیف با کد NOVELLA10 در سبد خرید", "/shop?sale=1"],
] as const;

function OfferBar() {
  const [index, setIndex] = useState(0);
  const offer = offers[index]!;
  return (
    <div className="offerbar">
      <button
        type="button"
        aria-label="پیام قبلی"
        onClick={() => setIndex((index + offers.length - 1) % offers.length)}
      >
        <ArrowRight size={16} />
      </button>
      <Link aria-live="polite" href={offer[1]}>
        {offer[0]}
      </Link>
      <button
        type="button"
        aria-label="پیام بعدی"
        onClick={() => setIndex((index + 1) % offers.length)}
      >
        <ArrowLeft size={16} />
      </button>
    </div>
  );
}

function SearchBox() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const matches = query.trim()
    ? applyFilters(products, parseFilters({ q: query })).slice(0, 4)
    : [];
  return (
    <form
      action="/shop"
      role="search"
      className="site-search"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <input
        value={query}
        name="q"
        autoComplete="off"
        type="search"
        maxLength={100}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        placeholder="جستجوی محصولات، دسته‌ها و ..."
        aria-label="جستجوی محصول"
      />
      <button type="submit" aria-label="جستجو">
        <Search size={20} />
      </button>
      {open && query.trim() && (
        <div className="suggestions">
          {matches.length ? (
            matches.map((p) => (
              <Link
                key={p.id}
                href={"/products/" + p.slug}
                onClick={() => {
                  setOpen(false);
                  setQuery("");
                }}
              >
                <Image
                  className="jewel-photo rounded-lg"
                  src={p.image}
                  alt=""
                  width={46}
                  height={46}
                />
                <span>
                  {p.name}
                  <small className="block pt-1 text-gold">{formatToman(p.variants[0].price)}</small>
                </span>
              </Link>
            ))
          ) : (
            <p className="p-3 text-muted">محصولی پیدا نشد. نام دیگری را امتحان کنید.</p>
          )}
          {matches.length > 0 && (
            <button className="flex w-full items-center justify-between p-3 text-gold">
              مشاهده نتایج جستجو <ArrowLeft size={18} />
            </button>
          )}
        </div>
      )}
    </form>
  );
}

function NavLinks({ active, close }: { active: string; close?: () => void }) {
  return (
    <>
      {nav.map(([href, label]) => (
        <Link
          key={href}
          href={href}
          aria-current={active === href ? "page" : undefined}
          onClick={close}
        >
          {label === "هدیه" && <Gift size={16} aria-hidden />}
          {label}
        </Link>
      ))}
    </>
  );
}

function ActiveNav({ path }: { path: string }) {
  const params = useSearchParams();
  const current =
    path === "/shop"
      ? (nav.slice(2).find(([href]) => {
          const [key, value] = href.split("?")[1]!.split("=");
          return params.get(key!) === value;
        })?.[0] ?? path)
      : path.startsWith("/products/")
        ? "/shop"
        : path;
  return <NavLinks active={current} />;
}

function MobileMenu({ path }: { path: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  return (
    <>
      <button
        aria-label="باز کردن منو"
        className="head-icon"
        onClick={() => ref.current?.showModal()}
      >
        <Menu />
      </button>
      <dialog
        className="nav-drawer"
        ref={ref}
        aria-label="منوی اصلی"
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
      >
        <div className="min-h-full bg-bg p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="wordmark">NOVELLA</span>
            <button className="head-icon" onClick={close} aria-label="بستن منو">
              <X />
            </button>
          </div>
          <nav>
            <NavLinks active={path} close={close} />
            <Link href="/account" onClick={close}>
              حساب من
            </Link>
            <Link href="/compare" onClick={close}>
              مقایسه محصولات
            </Link>
            <Link href="/blog" onClick={close}>
              مجله نوولا
            </Link>
            <Link href="/about" onClick={close}>
              درباره ما
            </Link>
          </nav>
        </div>
      </dialog>
    </>
  );
}

export function Header() {
  const path = usePathname();
  const home = path === "/";
  const checkout = path === "/cart" || path.startsWith("/checkout");
  const detail = path.startsWith("/products/");
  return (
    <header className={"site-header " + (checkout ? "hidden md:block" : "")}>
      {home && <OfferBar />}
      <div className="shell header-row">
        <div className="header-tools">
          <div className="md:hidden">
            {detail ? (
              <Link className="head-icon" href="/shop" aria-label="بازگشت به فروشگاه">
                <ChevronRight />
              </Link>
            ) : (
              <MobileMenu path={path} />
            )}
          </div>
          <ThemeToggle />
          <div className="hidden grow md:block">
            <SearchBox key={path} />
          </div>
        </div>
        <Link
          className={"wordmark " + (detail || path === "/shop" ? "hidden md:block" : "")}
          href="/"
          dir="ltr"
        >
          NOVELLA
        </Link>
        {(detail || path === "/shop") && (
          <span className="text-center text-base font-black md:hidden">
            {detail ? "جزئیات محصول" : "فروشگاه"}
          </span>
        )}
        <div className="header-actions">
          <Link href="/account" className="head-icon max-md:hidden" aria-label="حساب من">
            <UserRound />
          </Link>
          <Link href="/wishlist" className="head-icon" aria-label="علاقه‌مندی‌ها">
            <Heart />
          </Link>
          <Link href="/cart" className="head-icon" aria-label="سبد خرید">
            <ShoppingBag />
            <CartBadge />
          </Link>
        </div>
      </div>
      {home && (
        <div className="shell pb-3 md:hidden">
          <SearchBox />
        </div>
      )}
      <nav aria-label="اصلی" className="desktop-nav">
        <Suspense fallback={<NavLinks active={path} />}>
          <ActiveNav path={path} />
        </Suspense>
      </nav>
    </header>
  );
}
