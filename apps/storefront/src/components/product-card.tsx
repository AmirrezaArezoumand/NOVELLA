import type { Product } from "@novella/types";
import { formatToman } from "@novella/utils";
import Image from "@/components/studio-image";
import Link from "next/link";
import { AddToCart } from "./add-to-cart";
import { WishlistButton } from "./wishlist-button";
import { ChooseVariant } from "./choose-variant";

export function ProductCard({ product, eager = true }: { product: Product; eager?: boolean }) {
  const [variant] = product.variants;
  const href = "/products/" + product.slug;
  return (
    <article className="product-tile group">
      <Link href={href} className="block overflow-hidden bg-surface">
        <Image
          loading={eager ? "eager" : "lazy"}
          src={product.image}
          alt={product.name}
          width={356}
          height={356}
          sizes="(min-width:1024px) 300px, 50vw"
          className="jewel-photo aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>
      <WishlistButton productId={product.id} name={product.name} className="tile-heart absolute" />
      <div className="tile-info">
        <h3>
          <Link href={href}>{product.name}</Link>
        </h3>
        <p>{formatToman(variant.price)}</p>
        <div className="mt-auto">
          {product.variants.length > 1 ? (
            <ChooseVariant product={product} />
          ) : (
            <AddToCart productId={product.id} variantId={variant.id} disabled={!variant.inStock} />
          )}
        </div>
      </div>
    </article>
  );
}

export function ProductGrid({ items }: { items: Product[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4 xl:gap-4">
      {items.map((product, index) => (
        <li key={product.id} className="grid min-w-0">
          <ProductCard product={product} eager={index < 4} />
        </li>
      ))}
    </ul>
  );
}
