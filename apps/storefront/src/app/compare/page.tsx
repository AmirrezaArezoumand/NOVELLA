import type { Metadata } from "next";
import { CompareView } from "./view";

export const metadata: Metadata = { title: "مقایسه‌ی محصولات" };

export default function ComparePage() {
  return (
    <div className="shell py-8">
      <h1 className="section-title mb-6">مقایسه‌ی محصولات</h1>
      <CompareView />
    </div>
  );
}
