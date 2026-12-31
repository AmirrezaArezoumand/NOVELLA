import { normalizeSearch } from "./text";

/** Converts Persian/Arabic digits to Latin and drops spaces and dashes. */
export function digitsOnly(value: string): string {
  return normalizeSearch(value).replace(/[\s-]/g, "");
}

/** Returns the 11-digit form (09…) of an Iranian mobile number, or null. */
export function parseIranMobile(value: string): string | null {
  const match = /^(?:\+98|0098|98|0)?(9\d{9})$/.exec(digitsOnly(value));
  return match ? `0${match[1]}` : null;
}

/** Iranian postal codes are ten digits. */
export function parsePostalCode(value: string): string | null {
  const digits = digitsOnly(value);
  return /^\d{10}$/.test(digits) && !/^(\d)\1{9}$/.test(digits) ? digits : null;
}
