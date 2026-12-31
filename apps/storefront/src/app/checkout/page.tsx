import type { Metadata } from "next";
import { CheckoutHeading } from "./progress";
import { CheckoutView } from "./view";

export const metadata: Metadata = { title: "تسویه حساب" };

export default function CheckoutPage() {
  return (
    <div className="shell max-w-6xl pt-3 pb-12 sm:pt-7">
      <CheckoutHeading step={2} />
      <CheckoutView />
    </div>
  );
}
