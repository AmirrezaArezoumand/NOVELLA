"use client";

import type { Product } from "@novella/types";
import { toPersianDigits } from "@novella/utils";
import { ChevronLeft, ChevronRight, Share2, X, ZoomIn } from "lucide-react";
import { useRef, useState } from "react";
import Image from "@/components/studio-image";
import { WishlistButton } from "@/components/wishlist-button";

interface Shot {
  label: string;
  scale?: number;
  origin?: string;
  onModel?: boolean;
}

function shotsFor(product: Product): Shot[] {
  const full = { label: "نمای کامل" };
  if (product.category === "necklace")
    return [
      full,
      { label: "گردنبند روی مدل", onModel: true },
      { label: "جزئیات زنجیر", scale: 2.6, origin: "25% 20%" },
      { label: "جزئیات آویز", scale: 2.1, origin: "51% 92%" },
    ];
  const isPair = product.category === "earrings";
  return [
    full,
    { label: "نمای نزدیک", scale: 1.7, origin: isPair ? "14% 68%" : "50% 30%" },
    { label: "جزئیات محصول", scale: 2.4, origin: isPair ? "86% 16%" : "72% 68%" },
  ];
}

function Photo({
  product,
  shot,
  thumb = false,
}: {
  product: Product;
  shot: Shot;
  thumb?: boolean;
}) {
  return (
    <Image
      src={shot.onModel ? "/images/studio/campaign.webp" : product.image}
      alt={thumb ? "" : product.name + "، " + shot.label}
      width={540}
      height={540}
      loading={thumb ? "lazy" : "eager"}
      draggable={false}
      className="jewel-photo size-full object-cover"
      style={{
        objectPosition: shot.onModel
          ? "17% 100%"
          : product.category === "necklace"
            ? "center 80%"
            : "center",
        transform: shot.scale ? "scale(" + shot.scale + ")" : undefined,
        transformOrigin: shot.origin,
      }}
    />
  );
}

function Share({ name }: { name: string }) {
  const [copied, setCopied] = useState(false);
  async function share() {
    const url = location.origin + location.pathname;
    if (navigator.share) {
      try {
        await navigator.share({ title: name, url });
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.prompt("پیوند محصول را کپی کنید", url);
    }
  }
  return (
    <div className="flex flex-col items-end gap-2">
      <button
        type="button"
        aria-label="اشتراک‌گذاری محصول"
        onClick={share}
        className="grid size-11 place-items-center rounded-full bg-raised/90 hover:text-gold"
      >
        <Share2 className="size-5" aria-hidden />
      </button>
      {copied && (
        <span role="status" className="rounded-full bg-raised px-3 py-1 text-xs">
          پیوند کپی شد
        </span>
      )}
    </div>
  );
}

export function Gallery({ product }: { product: Product }) {
  const shots = shotsFor(product);
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchStart = useRef(0);
  const current = shots[index]!;
  const move = (step: number) => setIndex((i) => (i + step + shots.length) % shots.length);
  const count = toPersianDigits(index + 1) + " / " + toPersianDigits(shots.length);
  const swipe = {
    onTouchStart: (e: React.TouchEvent) => {
      touchStart.current = e.touches[0]!.clientX;
    },
    onTouchEnd: (e: React.TouchEvent) => {
      const dx = e.changedTouches[0]!.clientX - touchStart.current;
      if (Math.abs(dx) > 55) move(dx > 0 ? 1 : -1);
    },
  };
  return (
    <section aria-label="تصاویر محصول" className="flex flex-col gap-3 lg:flex-row">
      <div
        {...swipe}
        className="relative aspect-[1.18] min-w-0 grow overflow-hidden rounded-2xl bg-surface sm:aspect-square lg:order-2"
      >
        <button
          type="button"
          className="block size-full cursor-zoom-in focus-visible:-outline-offset-4"
          aria-label={"بزرگ‌نمایی " + current.label}
          onClick={() => dialog.current?.showModal()}
        >
          <Photo product={product} shot={current} />
          <span className="absolute end-3 top-3 hidden size-11 place-items-center rounded-full bg-raised/90 md:grid">
            <ZoomIn className="size-5" aria-hidden />
          </span>
        </button>
        <div className="absolute end-3 top-3 flex flex-col items-end gap-2 md:top-16">
          <div className="md:hidden">
            <WishlistButton productId={product.id} name={product.name} />
          </div>
          <Share name={product.name} />
        </div>
        <span
          className="pointer-events-none absolute bottom-3 end-3 rounded-full bg-raised/90 px-3 py-1 text-xs font-bold"
          dir="ltr"
          aria-live="polite"
        >
          {count}
        </span>
      </div>
      <div className="flex gap-2 lg:w-[17%] lg:shrink-0 lg:flex-col lg:gap-3">
        {shots.map((shot, i) => (
          <button
            key={shot.label}
            aria-label={shot.label}
            type="button"
            onClick={() => setIndex(i)}
            aria-pressed={i === index}
            className="aspect-square w-[18%] max-w-16 sm:max-w-22 overflow-hidden rounded-xl ring-1 ring-line hover:ring-accent aria-pressed:ring-2 aria-pressed:ring-gold aria-pressed:ring-offset-2 aria-pressed:ring-offset-bg lg:w-full"
          >
            <Photo product={product} shot={shot} thumb />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={"تصویر بزرگ " + product.name}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(1);
          if (e.key === "ArrowRight") move(-1);
        }}
        className="fixed inset-0 m-auto w-[min(92vw,76dvh,840px)] overflow-hidden rounded-2xl bg-bg text-ink backdrop:bg-black/75"
      >
        <div className="flex items-center justify-between px-3 py-1">
          <strong className="text-sm">{product.name}</strong>
          <button
            type="button"
            aria-label="بستن تصویر"
            className="head-icon"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <div {...swipe} className="aspect-square overflow-hidden">
          <Photo product={product} shot={current} />
        </div>
        <div className="flex items-center justify-between px-3 py-1">
          <button
            type="button"
            aria-label="تصویر قبلی"
            className="head-icon"
            onClick={() => move(-1)}
          >
            <ChevronRight />
          </button>
          <span aria-live="polite" className="text-sm">
            {current.label} · <bdi dir="ltr">{count}</bdi>
          </span>
          <button
            type="button"
            aria-label="تصویر بعدی"
            className="head-icon"
            onClick={() => move(1)}
          >
            <ChevronLeft />
          </button>
        </div>
      </dialog>
    </section>
  );
}
