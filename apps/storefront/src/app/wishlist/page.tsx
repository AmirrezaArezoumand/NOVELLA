import type { Metadata } from "next";
import { WishlistView } from "./view";

export const metadata: Metadata = { title: "علاقه‌مندی‌ها" };

export default function WishlistPage() {
  return (
    <div className="shell py-8">
      <h1 className="section-title mb-6">علاقه‌مندی‌ها</h1>
      <WishlistView />
    </div>
  );
}
