import Link from "next/link";

const columns = [
  {
    title: "دسترسی سریع",
    links: [
      { href: "/shop", label: "فروشگاه" },
      { href: "/compare", label: "مقایسه‌ی محصولات" },
      { href: "/blog", label: "مجله" },
      { href: "/wholesale", label: "همکاری و خرید عمده" },
    ],
  },
  {
    title: "راهنما و پشتیبانی",
    links: [
      { href: "/faq", label: "سؤالات متداول" },
      { href: "/size-guide", label: "راهنمای سایز" },
      { href: "/care", label: "راهنمای نگهداری" },
      { href: "/contact", label: "تماس با ما" },
    ],
  },
  {
    title: "درباره و قوانین",
    links: [
      { href: "/about", label: "درباره‌ی ما" },
      { href: "/shipping-policy", label: "شیوه‌ی ارسال" },
      { href: "/return-policy", label: "بازگشت کالا" },
      { href: "/privacy", label: "حریم خصوصی" },
      { href: "/terms", label: "قوانین و مقررات" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-10 border-t border-line bg-surface pb-24 md:pb-8">
      <div className="shell grid grid-cols-2 gap-6 py-10 lg:grid-cols-4">
        <div className="lg:order-last">
          <p className="font-display text-2xl font-semibold" dir="ltr">
            NOVELLA
          </p>
          <p className="mt-2 text-xs leading-6 text-muted sm:text-sm">
            این فروشگاه نمایشی است. قیمت‌ها آزمایشی‌اند و پرداخت یا ارسال واقعی انجام نمی‌شود.
          </p>
        </div>
        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="font-bold">{column.title}</h2>
            <ul className="mt-2 text-xs leading-6 text-muted sm:text-sm">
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
