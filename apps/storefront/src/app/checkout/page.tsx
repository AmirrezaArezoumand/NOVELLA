import type { Metadata } from "next";
import { CheckoutView } from "./view";

export const metadata: Metadata = { title: "تسویه حساب" };

export default function CheckoutPage() {
  return (
    <div className="shell py-8">
      <h1 className="section-title">تسویه حساب</h1>
      <CheckoutView />
    </div>
  );
}
