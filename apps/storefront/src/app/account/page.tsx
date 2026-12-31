import { ArrowLeft, GitCompareArrows, Heart, ShoppingBag, UserRound } from "lucide-react";
import Link from "next/link";
import { GuestOverview } from "./overview";
export const metadata = { title: "حساب من" };

export default function Account() {
  return (
    <section className="shell max-w-3xl py-9 sm:py-14">
      <div className="flex items-center gap-4">
        <div className="grid size-14 place-items-center rounded-full bg-surface text-gold">
          <UserRound />
        </div>
        <div>
          <h1 className="section-title">حساب مهمان</h1>
          <p className="mt-1 text-sm text-muted">اطلاعات خرید آزمایشی شما در همین مرورگر</p>
        </div>
      </div>
      <div className="mt-7 grid gap-3 sm:grid-cols-3">
        {[
          { href: "/cart", label: "سبد خرید", Icon: ShoppingBag },
          { href: "/wishlist", label: "علاقه‌مندی‌ها", Icon: Heart },
          { href: "/compare", label: "مقایسه محصولات", Icon: GitCompareArrows },
        ].map(({ href, label, Icon }) => (
          <Link
            key={href}
            className="flex items-center gap-3 rounded-xl border border-line bg-raised p-4 text-sm font-bold hover:border-gold"
            href={href}
          >
            <Icon size={20} className="text-gold" />
            {label}
            <ArrowLeft className="ms-auto" size={15} />
          </Link>
        ))}
      </div>
      <GuestOverview />
    </section>
  );
}
