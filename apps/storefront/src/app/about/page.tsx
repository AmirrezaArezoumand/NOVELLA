import type { Metadata } from "next";

export const metadata: Metadata = { title: "درباره‌ی ما", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return (
    <article className="shell max-w-2xl py-12 leading-8">
      <h1 className="section-title">درباره‌ی NOVELLA</h1>
      <p className="mt-4">
        NOVELLA برند زیورآلات و اکسسوری با رویکرد «لوکسِ مقرون‌به‌صرفه» است: طراحی ظریف و مدرن با
        قیمتی در دسترس.
      </p>
      <p className="mt-4 font-display text-2xl text-gold" dir="ltr">
        Elegance in Every Detail.
      </p>
    </article>
  );
}
