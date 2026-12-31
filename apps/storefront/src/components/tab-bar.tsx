"use client";
import { Heart, Home, LayoutGrid, ShoppingCart, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CartBadge } from "./cart-badge";

const tabs = [
  { href: "/", label: "خانه", icon: Home },
  { href: "/shop", label: "فروشگاه", icon: LayoutGrid },
  { href: "/wishlist", label: "علاقه‌مندی‌ها", icon: Heart },
  { href: "/cart", label: "سبد خرید", icon: ShoppingCart },
  { href: "/account", label: "حساب من", icon: UserRound },
];
export function TabBar() {
  const path = usePathname();
  if (path.startsWith("/checkout") || path.startsWith("/products/") || path === "/cart")
    return null;
  return (
    <nav aria-label="دسترسی موبایل" className="bottom-tabs md:hidden">
      {tabs.map(({ href, label, icon: Icon }) => (
        <Link key={href} href={href} aria-current={href === path ? "page" : undefined}>
          <span className="relative">
            <Icon size={21} aria-hidden />
            {href === "/cart" && <CartBadge />}
          </span>
          {label}
        </Link>
      ))}
    </nav>
  );
}
