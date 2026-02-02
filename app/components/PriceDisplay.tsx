import { convertCurrency, formatPrice, type Currency } from "@/app/lib/currency";

interface PriceDisplayProps {
  amountTHB: number;
  currency: Currency;
}

export function PriceDisplay({ amountTHB, currency }: PriceDisplayProps) {
  const convertedAmount = convertCurrency(amountTHB, "THB", currency);
  const formattedPrice = formatPrice(convertedAmount, currency);

  return <span className="text-lg font-semibold">{formattedPrice}</span>;
}
