import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { articles } from "@/lib/content";

export const metadata: Metadata = { title: "مجله", alternates: { canonical: "/blog" } };

export default function BlogPage() {
  return (
    <div className="shell py-8">
      <h1 className="section-title">مجله‌ی استایل</h1>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <li key={a.slug}>
            <Link
              href={`/blog/${a.slug}`}
              className="block overflow-hidden rounded-2xl border border-line bg-raised hover:border-gold"
            >
              <Image
                src={a.image}
                alt=""
                width={400}
                height={300}
                className="aspect-4/3 w-full object-cover"
              />
              <div className="p-4">
                <h2 className="font-extrabold">{a.title}</h2>
                <p className="mt-2 text-sm leading-7 text-muted">{a.summary}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
