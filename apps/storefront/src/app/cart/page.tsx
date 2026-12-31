import type { Metadata } from "next";
import { CheckoutHeading } from "../checkout/progress";
import { CartView } from "./view";

export const metadata: Metadata = { title: "سبد خرید" };

export default function CartPage() {
  return (
    <div className="shell max-w-6xl pt-3 pb-12 sm:pt-7">
      <CheckoutHeading step={1} />
      <CartView />
    </div>
  );
}
