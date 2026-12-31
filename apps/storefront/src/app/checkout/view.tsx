"use client";

import { formatToman } from "@novella/utils";
import { CreditCard, Truck, Wallet } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { OrderSummary } from "@/components/order-summary";
import { cartLines } from "@/lib/cart-lines";
import { DEMO_ORDER_KEY, PAYMENT_METHODS, priceOrder, type ShippingId } from "@/lib/checkout";
import { clearCart, useStore } from "@/lib/store";
import { EmptyCart } from "../cart/empty";
import { Address, validateAddress } from "./address";
import { CheckoutProgress } from "./progress";

const box = "min-w-0 rounded-2xl border border-line bg-raised p-2.5 sm:p-4";
const title = "mb-2 flex items-center gap-2 px-1 font-extrabold";
const choice =
  "mt-1.5 flex min-h-11 sm:mt-2 sm:min-h-14 cursor-pointer items-center gap-3 rounded-xl border border-line bg-surface px-3 py-1 sm:py-2 text-sm transition has-checked:border-gold has-checked:bg-accent/10";
const radio = "size-4 shrink-0 accent-(--btn)";

export function CheckoutView() {
  const router = useRouter();
  const { cart, coupon, ready } = useStore();
  const [shippingId, setShippingId] = useState<ShippingId>("standard");
  const [errors, setErrors] = useState<ReturnType<typeof validateAddress>>({});
  const [termsError, setTermsError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const sent = useRef(false);

  if (!ready || submitting)
    return (
      <p role="status" className="my-10 text-center text-muted">
        {submitting ? "در حال تأیید سفارش آزمایشی..." : "در حال بارگذاری..."}
      </p>
    );

  const lines = cartLines(cart);
  if (!lines.length) return <EmptyCart />;

  const result = priceOrder(lines, coupon, shippingId);

  function checkAddress(form: HTMLFormElement) {
    const errors = validateAddress(form);
    setErrors(errors);
    const [firstInvalid] = Object.keys(errors);
    if (firstInvalid) (form.elements.namedItem(firstInvalid) as HTMLElement)?.focus();
    return !firstInvalid;
  }

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sent.current) return;
    const form = event.currentTarget;
    if (!checkAddress(form)) return;
    const terms = form.elements.namedItem("terms") as HTMLInputElement;
    if (!terms.checked) {
      setTermsError(true);
      terms.focus();
      return;
    }
    sent.current = true;
    setSubmitting(true);
    // Persist only the simulated receipt for this tab, never the address fields.
    try {
      const payment = (form.elements.namedItem("payment") as RadioNodeList).value;
      sessionStorage.setItem(
        DEMO_ORDER_KEY,
        JSON.stringify({ total: result.total, shippingId, payment }),
      );
    } catch {
      // Confirmation remains available when browser storage is disabled.
    }
    clearCart();
    router.replace("/checkout/done");
  }

  return (
    <>
      <CheckoutProgress active={2} />
      <form
        noValidate
        autoComplete="off"
        onSubmit={submit}
        className="grid items-start gap-3 sm:gap-4 lg:grid-cols-[1fr_23rem] lg:gap-7"
      >
        <div className="min-w-0 space-y-3 sm:space-y-4">
          <Address errors={errors} onSave={checkAddress} />
          <fieldset className={box} aria-labelledby="shipping-title">
            <h2 className={title} id="shipping-title">
              <Truck className="size-5 text-gold" aria-hidden />
              روش ارسال
            </h2>
            {result.methods.map((method) => (
              <label key={method.id} className={choice}>
                <input
                  type="radio"
                  name="shipping"
                  value={method.id}
                  checked={method.id === shippingId}
                  onChange={() => setShippingId(method.id)}
                  className={radio}
                />
                <span>
                  <span className="block font-bold">{method.label}</span>
                  <span className="text-xs text-muted">{method.eta}</span>
                </span>
                <span className="ms-auto shrink-0 text-xs font-bold text-gold sm:text-sm">
                  {method.price === 0 ? "رایگان" : formatToman(method.price)}
                </span>
              </label>
            ))}
          </fieldset>
          <fieldset className={box} aria-labelledby="payment-title">
            <h2 className={title} id="payment-title">
              <Wallet className="size-5 text-gold" aria-hidden />
              روش پرداخت
            </h2>
            {PAYMENT_METHODS.map((method, i) => (
              <label key={method.id} className={choice}>
                <input
                  type="radio"
                  name="payment"
                  value={method.id}
                  defaultChecked={i === 0}
                  className={radio}
                />
                <span className="font-bold">{method.label}</span>
                <span className="ms-auto text-xs text-muted">{method.note}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <aside className="lg:sticky lg:top-6">
          <OrderSummary result={result}>
            <label className="mt-2 flex min-h-11 cursor-pointer items-center gap-2 text-[13px] leading-6 sm:text-sm">
              <input
                type="checkbox"
                name="terms"
                required
                className={radio}
                aria-invalid={termsError}
                aria-describedby={termsError ? "terms-error" : undefined}
                onChange={() => setTermsError(false)}
              />
              می‌دانم پرداخت و ارسال سفارش آزمایشی است.
            </label>
            {termsError && (
              <p role="alert" id="terms-error" className="mt-1 text-xs text-error">
                برای ادامه، آزمایشی بودن سفارش را تأیید کنید.
              </p>
            )}
            <button type="submit" className="btn mt-2 min-h-12 sm:mt-4 w-full text-base">
              <CreditCard className="size-5" aria-hidden />
              ثبت سفارش آزمایشی
            </button>
          </OrderSummary>
        </aside>
      </form>
    </>
  );
}
