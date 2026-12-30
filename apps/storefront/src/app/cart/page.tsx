import type { Metadata } from "next";
import { CartView } from "./view";

export const metadata: Metadata = { title: "سبد خرید" };

export default function CartPage() {
  return (
    <div className="shell py-8">
      <h1 className="section-title">سبد خرید</h1>
      <CartView />
    </div>
  );
}
