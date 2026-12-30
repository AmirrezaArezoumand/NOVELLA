import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-24 text-center">
      <h1 className="section-title">صفحه پیدا نشد</h1>
      <p className="mt-3 text-muted">نشانی را بررسی کنید یا به فروشگاه برگردید.</p>
      <Link href="/shop" className="btn mt-6">
        رفتن به فروشگاه
      </Link>
    </div>
  );
}
