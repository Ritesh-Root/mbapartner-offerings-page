// Shared formatting helpers for the courses UI.

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** Format a rupee amount, e.g. 14999 -> "₹14,999". */
export function formatPrice(amount: number): string {
  if (!amount || amount <= 0) return "Free";
  return inr.format(amount);
}

/** Percentage saved when an original price is present, e.g. 10 -> "10%". */
export function discountPercent(current: number, original?: number): number | null {
  if (!original || original <= current) return null;
  return Math.round(((original - current) / original) * 100);
}
