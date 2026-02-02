export type Currency = "THB" | "USD" | "EUR" | "RUB";

export const CURRENCY_RATES: Record<Currency, number> = {
  THB: 1,
  USD: 0.0286,
  EUR: 0.0263,
  RUB: 2.57,
};

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  THB: "฿",
  USD: "$",
  EUR: "€",
  RUB: "₽",
};

export function convertCurrency(amount: number, from: Currency, to: Currency): number {
  if (from === to) return amount;

  const amountInTHB = from === "THB" ? amount : amount / CURRENCY_RATES[from];
  return to === "THB" ? amountInTHB : amountInTHB * CURRENCY_RATES[to];
}

export function formatPrice(amount: number, currency: Currency): string {
  const symbol = CURRENCY_SYMBOLS[currency];
  const formattedNumber = new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  
  return `${formattedNumber} ${symbol}`;
}
