"use client";

import type { Product } from "@novella/types";
import { ShoppingCart, X } from "lucide-react";
import { useRef, useState } from "react";
import Image from "@/components/studio-image";
import Link from "next/link";
import { formatToman } from "@novella/utils";
import { addToCart, MAX_QUANTITY, useStore } from "@/lib/store";

export function ChooseVariant({ product }: { product: Product }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const [added, setAdded] = useState(false);
  const variant = product.variants[index]!;
  const { cart } = useStore();
  const full = cart.some((l) => l.variantId === variant.id && l.quantity >= MAX_QUANTITY);
  return (
    <>
      <button
        type="button"
        className="btn w-full"
        onClick={() => {
          setAdded(false);
          ref.current?.showModal();
        }}
      >
        <ShoppingCart size={17} />
        افزودن به سبد
      </button>
      <dialog
        aria-label={product.name}
        ref={ref}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
        className="quick-view"
      >
        <div className="bg-bg p-5 text-start">
          <div className="mb-5 flex items-center gap-3">
            <Image
              className="jewel-photo rounded-xl"
              src={product.image}
              alt=""
              width={70}
              height={70}
            />
            <div className="grow">
              <Link href={"/products/" + product.slug} className="font-bold">
                {product.name}
              </Link>
              <p className="mt-2 font-bold text-gold">{formatToman(variant.price)}</p>
            </div>
            <button
              type="button"
              aria-label="بستن"
              className="head-icon"
              onClick={() => ref.current?.close()}
            >
              <X />
            </button>
          </div>
          {added ? (
            <>
              <p role="status" className="mb-5">
                به سبد خرید اضافه شد.
              </p>
              <div className="flex gap-2">
                <Link href="/cart" className="btn grow">
                  مشاهده سبد
                </Link>
                <button
                  type="button"
                  className="btn-outline grow"
                  onClick={() => ref.current?.close()}
                >
                  ادامه خرید
                </button>
              </div>
            </>
          ) : (
            <>
              <label className="block text-sm font-bold">
                {product.optionName}
                <select
                  className="field mt-2"
                  value={index}
                  onChange={(e) => setIndex(Number(e.target.value))}
                >
                  {product.variants.map((v, i) => (
                    <option key={v.id} value={i} disabled={!v.inStock}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </label>
              <button
                type="button"
                disabled={full || !variant.inStock}
                className="btn mt-4 w-full"
                onClick={() => {
                  addToCart(product.id, variant.id);
                  setAdded(true);
                }}
              >
                {full ? "حداکثر تعداد در سبد است" : "افزودن به سبد خرید"}
              </button>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
