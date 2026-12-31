"use client";

import { parseIranMobile, parsePostalCode, quote } from "@novella/utils";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { OrderSummary } from "@/components/order-summary";
import { cartLines } from "@/lib/cart-lines";
import { DEMO_ORDER_KEY, findCoupon, PAYMENT_METHODS, SHIPPING_METHODS } from "@/lib/checkout";
import { clearCart, useStore } from "@/lib/store";

const FIELDS = [
  {
    name: "fullName",
    label: "نام و نام خانوادگی",
    autoComplete: "name",
    error: "نام را کامل وارد کنید.",
  },
  {
    name: "mobile",
    label: "شماره‌ی موبایل",
    autoComplete: "tel",
    error: "شماره‌ی موبایل معتبر نیست.",
  },
  {
    name: "province",
    label: "استان",
    autoComplete: "address-level1",
    error: "استان را وارد کنید.",
  },
  { name: "city", label: "شهر", autoComplete: "address-level2", error: "شهر را وارد کنید." },
  {
    name: "address",
    label: "نشانی",
    autoComplete: "street-address",
    error: "نشانی کامل را وارد کنید.",
  },
  {
    name: "postalCode",
    label: "کد پستی",
    autoComplete: "postal-code",
    error: "کد پستی باید ۱۰ رقم باشد.",
  },
] as const;

type Errors = Partial<Record<(typeof FIELDS)[number]["name"] | "terms", string>>;

function validate(data: FormData): Errors {
  const value = (name: string) => String(data.get(name) ?? "").trim();
  const errors: Errors = {};
  for (const field of FIELDS) {
    const v = value(field.name);
    const ok =
      field.name === "mobile"
        ? parseIranMobile(v) !== null
        : field.name === "postalCode"
          ? parsePostalCode(v) !== null
          : v.length >= (field.name === "address" ? 10 : 2);
    if (!ok) errors[field.name] = field.error;
  }
  if (!data.get("terms")) errors.terms = "برای ادامه، آزمایشی بودن سفارش را تأیید کنید.";
  return errors;
}

export function CheckoutView() {
  const router = useRouter();
  const { cart, coupon, ready } = useStore();
  const [shippingId, setShippingId] = useState<string>(SHIPPING_METHODS[0].id);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const sent = useRef(false);

  if (!ready)
    return (
      <p role="status" className="mt-6 text-muted">
        در حال بارگذاری...
      </p>
    );

  const lines = cartLines(cart);
  if (lines.length === 0 && !submitting) {
    return (
      <div className="mt-6 rounded-2xl border border-line p-10 text-center">
        <p className="text-muted">سبد خرید شما خالی است.</p>
        <Link href="/shop" className="btn mt-4">
          رفتن به فروشگاه
        </Link>
      </div>
    );
  }

  const shipping = SHIPPING_METHODS.find((m) => m.id === shippingId) ?? SHIPPING_METHODS[0];

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sent.current) return;
    const form = event.currentTarget;
    const found = validate(new FormData(form));
    setErrors(found);
    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }
    sent.current = true;
    setSubmitting(true);
    const { total } = quote(
      lines.map((l) => ({ unitPrice: l.variant.price, quantity: l.quantity })),
      shipping.price,
      findCoupon(coupon ?? ""),
    );
    // Personal details are deliberately neither stored nor sent anywhere.
    try {
      sessionStorage.setItem(DEMO_ORDER_KEY, String(total));
    } catch {
      // The confirmation page still explains that this was a demo.
    }
    router.push("/checkout/done");
    clearCart();
  }

  return (
    <form
      noValidate
      onSubmit={submit}
      className="mt-6 grid items-start gap-6 lg:grid-cols-[1fr_20rem]"
    >
      <div className="space-y-4">
        <fieldset className="rounded-2xl border border-line bg-raised p-4">
          <legend className="px-1 font-extrabold">آدرس ارسال</legend>
          <p className="text-xs leading-6 text-muted">
            این یک نسخه‌ی نمایشی است؛ اطلاعات واقعی وارد نکنید. چیزی ارسال یا ذخیره نمی‌شود.
          </p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <label
                key={f.name}
                className={`block text-sm ${f.name === "address" ? "sm:col-span-2" : ""}`}
              >
                {f.label}
                <input
                  name={f.name}
                  autoComplete={f.autoComplete}
                  required
                  className="field mt-1"
                  aria-invalid={!!errors[f.name]}
                  aria-describedby={errors[f.name] ? `${f.name}-error` : undefined}
                />
                {errors[f.name] && (
                  <span id={`${f.name}-error`} className="mt-1 block text-xs text-error">
                    {errors[f.name]}
                  </span>
                )}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="rounded-2xl border border-line bg-raised p-4">
          <legend className="px-1 font-extrabold">روش ارسال</legend>
          {SHIPPING_METHODS.map((m) => (
            <label
              key={m.id}
              className="mt-2 flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-line px-4 text-sm has-checked:border-gold"
            >
              <input
                type="radio"
                name="shipping"
                value={m.id}
                checked={m.id === shippingId}
                onChange={() => setShippingId(m.id)}
                className="accent-(--btn)"
              />
              <span className="font-bold">{m.label}</span>
              <span className="ms-auto text-xs text-muted">{m.eta}</span>
            </label>
          ))}
        </fieldset>
        <fieldset className="rounded-2xl border border-line bg-raised p-4">
          <legend className="px-1 font-extrabold">روش پرداخت</legend>
          {PAYMENT_METHODS.map((m, i) => (
            <label
              key={m.id}
              className="mt-2 flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-line px-4 text-sm has-checked:border-gold"
            >
              <input
                type="radio"
                name="payment"
                value={m.id}
                defaultChecked={i === 0}
                className="accent-(--btn)"
              />
              <span className="font-bold">{m.label}</span>
              <span className="ms-auto text-xs text-muted">{m.note}</span>
            </label>
          ))}
        </fieldset>
      </div>
      <aside>
        <OrderSummary lines={lines} couponCode={coupon} shipping={shipping.price}>
          <label className="mt-4 flex gap-2 text-sm leading-6">
            <input
              type="checkbox"
              name="terms"
              className="mt-1 accent-(--btn)"
              aria-invalid={!!errors.terms}
            />
            می‌دانم این سفارش آزمایشی است و پرداختی انجام نمی‌شود.
          </label>
          {errors.terms && (
            <p role="alert" className="mt-1 text-xs text-error">
              {errors.terms}
            </p>
          )}
          <button type="submit" disabled={submitting} className="btn mt-4 w-full">
            ثبت سفارش آزمایشی
          </button>
        </OrderSummary>
      </aside>
    </form>
  );
}
