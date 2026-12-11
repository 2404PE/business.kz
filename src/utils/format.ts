export function formatPrice(amount: number): string {
  const grouped = String(Math.round(amount)).replace(/\B(?=(\d{3})+$)/g, " ");
  return `${grouped} ₸`;
}

/** Months needed to earn the price back, or null when there is no profit. */
export function paybackMonths(price: number, monthlyProfit: number | null): number | null {
  if (!monthlyProfit || monthlyProfit <= 0) return null;
  return Math.ceil(price / monthlyProfit);
}
