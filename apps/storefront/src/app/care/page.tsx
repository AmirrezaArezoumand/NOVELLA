import type { Metadata } from "next";

export const metadata: Metadata = { title: "راهنمای نگهداری", alternates: { canonical: "/care" } };

const tips = [
  "زیورآلات روکش‌دار را از آب، عرق، عطر و مواد شوینده دور نگه دارید.",
  "پس از هر بار استفاده با پارچه‌ی نرم و خشک تمیز کنید.",
  "هر قطعه را جداگانه در کیسه یا جعبه نگه دارید تا خط نیفتد.",
  "پیش از ورزش، حمام و خواب زیورآلات را درآورید.",
];

export default function CarePage() {
  return (
    <article className="shell max-w-2xl py-12 leading-8">
      <h1 className="section-title">راهنمای نگهداری زیورآلات</h1>
      <ul className="mt-4 list-disc ps-5">
        {tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>
    </article>
  );
}
