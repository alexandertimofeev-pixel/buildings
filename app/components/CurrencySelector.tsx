"use client";

import { useTransition } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { type Currency } from "@/app/lib/currency";
import { setCurrency } from "@/app/actions/currency";

interface CurrencySelectorProps {
  currentCurrency: Currency;
}

export function CurrencySelector({ currentCurrency }: CurrencySelectorProps) {
  const [_, startTransition] = useTransition();

  const handleCurrencyChange = (value: Currency) => {
    startTransition(async () => {
      await setCurrency(value);
    });
  };

  return (
    <Select
      value={currentCurrency}
      onValueChange={handleCurrencyChange}
    >
      <SelectTrigger className="w-[140px]">
        <SelectValue placeholder="Выберите валюту" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="THB">THB (฿)</SelectItem>
        <SelectItem value="USD">USD ($)</SelectItem>
        <SelectItem value="EUR">EUR (€)</SelectItem>
        <SelectItem value="RUB">RUB (₽)</SelectItem>
      </SelectContent>
    </Select>
  );
}
