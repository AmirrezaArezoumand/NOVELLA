"use client";

import { Heart, Home, LayoutGrid, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { href: "/", label: "خانه", icon: Home },
  { href: "/shop", label: "فروشگاه", icon: LayoutGrid },
  { href: "/wishlist", label: "علاقه‌مندی‌ها", icon: Heart },
  { href: "/cart", label: "سبد خرید", icon: ShoppingCart },
];

export function TabBar() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="دسترسی موبایل"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-bg/90 backdrop-blur md:hidden"
    >
      <ul className="grid grid-cols-4">
        {tabs.map(({ href, label, icon: Icon }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="flex min-h-14 flex-col items-center justify-center gap-1 text-xs aria-[current=page]:text-gold"
            >
              <Icon className="size-5" aria-hidden />
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
