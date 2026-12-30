import Link from "next/link";

const columns = [
  {
    title: "دسترسی سریع",
    links: [
      { href: "/shop", label: "فروشگاه" },
      { href: "/shop?sale=1", label: "تخفیف‌ها" },
      { href: "/wishlist", label: "علاقه‌مندی‌ها" },
      { href: "/cart", label: "سبد خرید" },
    ],
  },
  {
    title: "راهنما و برند",
    links: [
      { href: "/about", label: "درباره‌ی ما" },
      { href: "/care", label: "راهنمای نگهداری" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-line bg-surface pb-24 md:pb-8">
      <div className="shell grid gap-8 py-10 sm:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold" dir="ltr">
            NOVELLA
          </p>
          <p className="mt-2 text-sm text-muted">زیورآلات و اکسسوری مدرن و مقرون‌به‌صرفه.</p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="font-bold">{column.title}</h2>
            <ul className="mt-2 text-sm text-muted">
              {column.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="inline-block py-2 hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
    </footer>
  );
}
