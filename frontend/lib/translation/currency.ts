export const currencies = ["USD", "EUR", "INR", "JPY", "GBP", "BTC", "ETH"];

export function formatCurrency(amount: number, currency: string): string {
  return new Intl.NumberFormat(undefined, {
    style: "currency",
    currency,
  }).format(amount);
}
