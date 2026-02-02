import { getCurrency } from "@/app/actions/currency";
import { CurrencySelector } from "./CurrencySelector";

export async function Header() {
  const currency = await getCurrency();

  return (
    <header className="border-b bg-background sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Недвижимость</h1>
          <CurrencySelector currentCurrency={currency} />
        </div>
      </div>
    </header>
  );
}
