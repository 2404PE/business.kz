const NBSP = String.fromCharCode(160);

export function formatPrice(amount: number): string {
  const grouped = String(Math.round(amount)).replace(/\B(?=(\d{3})+$)/g, NBSP);
  return `${grouped}${NBSP}₸`;
}

export function paybackMonths(price: number, monthlyProfit: number): number | null {
  if (monthlyProfit <= 0) return null;
  return Math.ceil(price / monthlyProfit);
}
