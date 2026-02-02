"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { Currency } from "@/app/lib/currency";

const CURRENCY_COOKIE_NAME = "selected-currency";

export async function setCurrency(currency: Currency) {
  const cookieStore = await cookies();
  cookieStore.set(CURRENCY_COOKIE_NAME, currency, {
    maxAge: 60 * 60 * 24 * 365, // 1 year
    path: "/",
  });
  revalidatePath("/");
}

export async function getCurrency(): Promise<Currency> {
  try {
    const cookieStore = await cookies();
    const currency = cookieStore.get(CURRENCY_COOKIE_NAME)?.value as Currency | undefined;
    
    return (currency && ["THB", "USD", "EUR", "RUB"].includes(currency))
      ? currency
      : "THB";
  } catch (error) {
    return "THB";
  }
}
