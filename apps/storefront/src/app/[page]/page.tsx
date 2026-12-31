import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { infoPages } from "@/lib/content";

type Props = { params: Promise<{ page: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => infoPages.map((p) => ({ page: p.slug }));

const find = async (params: Props["params"]) => {
  const { page } = await params;
  return infoPages.find((p) => p.slug === page);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await find(params);
  return page ? { title: page.title, alternates: { canonical: `/${page.slug}` } } : {};
}

export default async function InfoPageView({ params }: Props) {
  const page = await find(params);
  if (!page) notFound();
  return (
    <article className="shell max-w-2xl py-12 leading-8">
      <h1 className="section-title">{page.title}</h1>
      {page.draft && (
        <p className="mt-4 rounded-xl border border-line bg-surface p-3 text-sm text-muted">
          پیش‌نویس: این متن هنوز توسط صاحب کسب‌وکار تأیید نشده است.
        </p>
      )}
      {page.sections.map((s) => (
        <section key={s.heading} className="mt-6">
          <h2 className="font-extrabold">{s.heading}</h2>
          <p className="mt-2 text-muted">{s.text}</p>
        </section>
      ))}
    </article>
  );
}
