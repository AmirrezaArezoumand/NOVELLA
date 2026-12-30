"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div className="shell py-24 text-center">
      <h1 className="section-title">مشکلی پیش آمد</h1>
      <p className="mt-3 text-muted">بارگذاری این صفحه ناموفق بود.</p>
      <button type="button" className="btn mt-6" onClick={reset}>
        تلاش دوباره
      </button>
    </div>
  );
}
