import { parseIranMobile, parsePostalCode } from "@novella/utils";
import { MapPin, Pencil } from "lucide-react";
import { useState } from "react";

const sample = {
  fullName: "مهمان نوولا",
  mobile: "۰۹۰۰۰۰۰۰۰۰۰",
  province: "تهران",
  city: "تهران",
  address: "خیابان نمونه، کوچه نسترن، پلاک ۲۴",
  postalCode: "۱۲۳۴۵۶۷۸۹۰",
};

const fields = [
  { name: "fullName", label: "نام و نام خانوادگی", error: "نام را کامل وارد کنید." },
  { name: "mobile", label: "شماره موبایل", error: "شماره موبایل معتبر نیست." },
  { name: "province", label: "استان", error: "استان را وارد کنید." },
  { name: "city", label: "شهر", error: "شهر را وارد کنید." },
  { name: "address", label: "نشانی", error: "نشانی کامل را وارد کنید." },
  { name: "postalCode", label: "کد پستی", error: "کد پستی باید ۱۰ رقم باشد." },
] as const;

type Errors = Partial<Record<keyof typeof sample, string>>;

export function validateAddress(form: HTMLFormElement) {
  const errors: Errors = {};
  for (const field of fields) {
    const input = form.elements.namedItem(field.name) as HTMLInputElement;
    const value = input.value.trim();
    const ok =
      field.name === "mobile"
        ? parseIranMobile(value) !== null
        : field.name === "postalCode"
          ? parsePostalCode(value) !== null
          : value.length >= (field.name === "address" ? 10 : 2);
    if (!ok) errors[field.name] = field.error;
  }
  return errors;
}

export function Address({
  errors,
  onSave,
}: {
  errors: Errors;
  onSave: (form: HTMLFormElement) => boolean;
}) {
  const [editing, setEditing] = useState(false);
  const [values, setValues] = useState(sample);

  return (
    <section className="rounded-2xl border border-line bg-raised px-4 pb-3 sm:px-5">
      <div className="flex min-h-12 items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 font-extrabold">
          <MapPin className="size-5 text-gold" aria-hidden />
          آدرس ارسال
          {!editing && <span className="text-xs font-normal text-muted">(نمونه)</span>}
        </h2>
        <button
          type="button"
          aria-expanded={editing}
          aria-controls="address-editor"
          className="flex min-h-11 cursor-pointer items-center gap-1.5 text-sm font-bold text-gold"
          onClick={(e) => {
            if (!editing || onSave(e.currentTarget.form!)) setEditing(!editing);
          }}
        >
          {!editing && <Pencil className="size-3.5" aria-hidden />}
          {editing ? "تأیید نشانی" : "ویرایش"}
        </button>
      </div>
      {!editing && (
        <p className="text-sm leading-6 wrap-anywhere">
          {values.city}، {values.address}
        </p>
      )}
      <p hidden={!editing} className="mt-1 text-xs leading-6 text-muted">
        نشانی نمونه است. لطفاً اطلاعات واقعی وارد نکنید.
      </p>
      <div id="address-editor" hidden={!editing}>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {fields.map((field) => {
            const numeric = field.name === "mobile" || field.name === "postalCode";
            return (
              <label
                key={field.name}
                className={`block text-sm ${field.name === "address" ? "sm:col-span-2" : ""}`}
              >
                {field.label}
                <input
                  name={field.name}
                  autoComplete="off"
                  inputMode={numeric ? "numeric" : "text"}
                  dir={numeric ? "ltr" : "rtl"}
                  maxLength={field.name === "address" ? 200 : 60}
                  required
                  className="field mt-1 aria-invalid:border-error"
                  value={values[field.name]}
                  onChange={(e) => setValues({ ...values, [field.name]: e.target.value })}
                  aria-invalid={!!errors[field.name]}
                  aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                />
                {errors[field.name] && (
                  <span id={`${field.name}-error`} className="mt-1 block text-xs text-error">
                    {errors[field.name]}
                  </span>
                )}
              </label>
            );
          })}
        </div>
      </div>
    </section>
  );
}
