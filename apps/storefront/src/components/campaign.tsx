"use client";

import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";

const slides = [
  {
    intro: "زیورآلات و اکسسوری‌های",
    title: "مدرن و مقرون‌به‌صرفه",
    mobile: "مدرن و خاص",
    sub: "استایل خاص، برای هر سلیقه",
    href: "/shop?sort=newest",
    action: "مشاهده مجموعه جدید",
    short: "خرید مجموعه جدید",
    image: "portrait",
  },
  {
    intro: "کالکشن مینیمال",
    title: "زیبایی در سادگی",
    sub: "انتخابی ظریف برای هر روز",
    href: "/shop?collection=minimal",
    action: "مشاهده کالکشن",
    image: "minimal",
  },
  {
    intro: "هدیه‌های نوولا",
    title: "برای یک لحظه خاص",
    sub: "گردنبند، گوشواره و دستبندهای منتخب",
    href: "/shop?collection=gifts",
    action: "انتخاب هدیه",
    image: "gifting",
  },
];
export function Campaign() {
  const [slide, setSlide] = useState(0);
  const start = useRef(0);
  function move(step: number) {
    setSlide((i) => (i + step + slides.length) % slides.length);
  }
  const item = slides[slide]!;
  return (
    <section
      className={"campaign " + item.image}
      aria-label="مجموعه‌های نوولا"
      aria-roledescription="اسلایدشو"
      onTouchStart={(e) => {
        start.current = e.touches[0]!.clientX;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0]!.clientX - start.current;
        if (Math.abs(dx) > 56) move(dx > 0 ? 1 : -1);
      }}
    >
      <div className="campaign-art" key={item.image} />
      <div className="campaign-inner shell">
        <div className="campaign-copy" aria-live="polite">
          <div dir="ltr" className="campaign-name">
            NOVELLA
          </div>
          <h1>
            <span>{item.intro}</span>
            <strong className="hidden sm:block">{item.title}</strong>
            <strong className="block sm:hidden">{item.mobile ?? item.title}</strong>
          </h1>
          <p>{item.sub}</p>
          <Link href={item.href} className="btn">
            <span className="hidden sm:inline">{item.action}</span>
            <span className="sm:hidden">{item.short ?? item.action}</span>
            <ChevronLeft size={18} />
          </Link>
        </div>
      </div>
      <div className="campaign-controls">
        <button onClick={() => move(-1)} aria-label="اسلاید قبلی">
          <ChevronRight size={17} />
        </button>
        {slides.map(({ intro }, i) => (
          <button
            key={intro}
            aria-label={intro}
            aria-pressed={slide === i}
            onClick={() => setSlide(i)}
          >
            <span />
          </button>
        ))}
        <button onClick={() => move(1)} aria-label="اسلاید بعدی">
          <ChevronLeft size={17} />
        </button>
      </div>
    </section>
  );
}

export function Newsletter() {
  const [done, setDone] = useState(false);
  return (
    <section className="newsletter">
      <div>
        <h2 className="section-title">عضویت در خبرنامه</h2>
        <p>برای اطلاع از مجموعه‌های تازه و تخفیف‌های نوولا</p>
      </div>
      {done ? (
        <div role="status" className="flex flex-wrap items-center gap-4 text-sm">
          عضویت آزمایشی انجام شد. ایمیلی ذخیره یا ارسال نشد.
          <button className="text-gold underline" onClick={() => setDone(false)}>
            بازگشت
          </button>
        </div>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setDone(true);
          }}
        >
          <input
            type="email"
            aria-label="نشانی ایمیل نمونه"
            autoComplete="off"
            placeholder="ایمیل خود را وارد کنید"
            required
            className="field"
          />
          <button className="btn">
            عضویت <ArrowLeft size={16} />
          </button>
          <small>فرم آزمایشی است و ایمیل شما ذخیره نمی‌شود.</small>
        </form>
      )}
    </section>
  );
}
