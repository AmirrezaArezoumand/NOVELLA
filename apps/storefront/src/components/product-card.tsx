import type { Product } from "@novella/types";
import Image from "next/image";
import Link from "next/link";
import { AddToCart } from "./add-to-cart";
import { Price } from "./price";
import { WishlistButton } from "./wishlist-button";

export function ProductCard({ product }: { product: Product }) {
  const [variant] = product.variants;
  const href = `/products/${product.slug}`;
  return (
    <article className="group relative flex flex-col rounded-2xl border border-line bg-raised p-2">
      <Link href={href} className="block overflow-hidden rounded-xl bg-surface">
        <Image
          src={product.image}
          alt={product.name}
          width={360}
          height={360}
          sizes="(min-width: 1024px) 280px, 50vw"
          className="aspect-square w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </Link>
      <WishlistButton productId={product.id} name={product.name} className="absolute end-4 top-4" />
      <div className="flex flex-1 flex-col gap-2 px-1 pt-3 text-center">
        <h3 className="text-sm font-bold">
          <Link href={href} className="hover:text-gold">
            {product.name}
          </Link>
        </h3>
        <Price variant={variant} />
        <div className="mt-auto">
          {product.variants.length > 1 ? (
            <Link href={href} className="btn-outline w-full px-1 text-xs sm:text-sm">
              انتخاب {product.optionName}
            </Link>
          ) : (
            <AddToCart
              productId={product.id}
              variantId={variant.id}
              disabled={!variant.inStock}
              outline
            />
          )}
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {items.map((product) => (
        <li key={product.id} className="grid">
          <ProductCard product={product} />
        </li>
      ))}
    </ul>
  );
}
