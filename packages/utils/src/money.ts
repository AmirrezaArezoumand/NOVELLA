function assertAmount(rial: number): void {
  if (!Number.isSafeInteger(rial) || rial < 0) {
    throw new RangeError(`Invalid Rial amount: ${rial}`);
  }
}

/** Formats a Rial amount for display in Toman, e.g. 24900000 -> "۲٬۴۹۰٬۰۰۰ تومان". */
export function formatToman(rial: number): string {
  assertAmount(rial);
  const toman = (rial - (rial % 10)) / 10;
  return `${new Intl.NumberFormat("fa-IR").format(toman)} تومان`;
}

export function lineTotal(unitPrice: number, quantity: number): number {
  assertAmount(unitPrice);
  if (!Number.isInteger(quantity) || quantity < 1) {
    throw new RangeError(`Invalid quantity: ${quantity}`);
  }
  const total = unitPrice * quantity;
  assertAmount(total);
  return total;
}

/** Whole-number discount percentage, rounded down so it is never overstated. */
export function discountPercent(price: number, compareAt: number): number {
  assertAmount(price);
  assertAmount(compareAt);
  if (compareAt <= price) return 0;
  const scaled = (compareAt - price) * 100;
  return (scaled - (scaled % compareAt)) / compareAt;
}
