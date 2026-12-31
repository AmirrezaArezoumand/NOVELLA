import type { CartLine } from "./store";
import { findVariant } from "./catalog";

/** Joins stored ids with the catalogue: prices never come from browser storage. */
export const cartLines = (cart: CartLine[]) =>
  cart.flatMap((line) => {
    const found = findVariant(line.productId, line.variantId);
    return found?.variant.inStock ? [{ ...found, quantity: line.quantity }] : [];
  });
