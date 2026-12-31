import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }));

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return articles.find((a) => a.slug === slug);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await find(params);
  return article
    ? {
        title: article.title,
        description: article.summary,
        alternates: { canonical: `/blog/${article.slug}` },
      }
    : {};
}

export default async function ArticlePage({ params }: Props) {
  const article = await find(params);
  if (!article) notFound();
  return (
    <article className="shell max-w-2xl py-8 leading-8">
      <Link href="/blog" className="inline-block py-2 text-sm text-gold">
        بازگشت به مجله
      </Link>
      <h1 className="section-title mt-2">{article.title}</h1>
      <Image
        src={article.image}
        alt=""
        width={640}
        height={360}
        priority
        className="mt-4 aspect-video w-full rounded-2xl object-cover"
      />
      {article.paragraphs.map((p) => (
        <p key={p} className="mt-4">
          {p}
        </p>
      ))}
    </article>
  );
}
