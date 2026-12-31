"use client";

/** Guest cart and wishlist kept in the browser. Only ids and quantities are stored. */
import { useSyncExternalStore } from "react";

export interface CartLine {
  productId: string;
  variantId: string;
  quantity: number;
}

interface State {
  cart: CartLine[];
  wishlist: string[];
  coupon?: string;
  ready: boolean;
}

export const MAX_QUANTITY = 10;
const KEY = "novella:v1";
const EMPTY: State = { cart: [], wishlist: [], ready: false };
const listeners = new Set<() => void>();
let state: State | undefined;

function load(): State {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<State>;
    const cart = (Array.isArray(raw.cart) ? raw.cart : []).filter(
      (l) =>
        typeof l?.productId === "string" &&
        typeof l.variantId === "string" &&
        Number.isInteger(l.quantity) &&
        l.quantity > 0 &&
        l.quantity <= MAX_QUANTITY,
    );
    const wishlist = (Array.isArray(raw.wishlist) ? raw.wishlist : []).filter(
      (id) => typeof id === "string",
    );
    const coupon = typeof raw.coupon === "string" ? raw.coupon.slice(0, 32) : undefined;
    return { cart, wishlist, coupon, ready: true };
  } catch {
    return { ...EMPTY, ready: true };
  }
}

const snapshot = () => (state ??= load());

function commit(next: State) {
  state = next;
  try {
    localStorage.setItem(
      KEY,
      JSON.stringify({ cart: next.cart, wishlist: next.wishlist, coupon: next.coupon }),
    );
  } catch {
    // Storage can be unavailable (private mode); the session copy still works.
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = load();
      listener();
    }
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export const useStore = () => useSyncExternalStore(subscribe, snapshot, () => EMPTY);

export function setQuantity(productId: string, variantId: string, quantity: number) {
  const current = snapshot();
  const rest = current.cart.filter((l) => l.variantId !== variantId);
  const exists = rest.length !== current.cart.length;
  const next = Math.min(quantity, MAX_QUANTITY);
  const cart =
    next < 1
      ? rest
      : exists
        ? current.cart.map((l) => (l.variantId === variantId ? { ...l, quantity: next } : l))
        : [...current.cart, { productId, variantId, quantity: next }];
  commit({ ...current, cart });
}

export function addToCart(productId: string, variantId: string, quantity = 1) {
  const line = snapshot().cart.find((l) => l.variantId === variantId);
  setQuantity(productId, variantId, (line?.quantity ?? 0) + quantity);
}

export function toggleWishlist(productId: string) {
  const current = snapshot();
  const wishlist = current.wishlist.includes(productId)
    ? current.wishlist.filter((id) => id !== productId)
    : [...current.wishlist, productId];
  commit({ ...current, wishlist });
}

export function setCoupon(coupon: string | undefined) {
  commit({ ...snapshot(), coupon });
}

export function clearCart() {
  commit({ ...snapshot(), cart: [], coupon: undefined });
}
