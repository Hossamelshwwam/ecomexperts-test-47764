import type { PriceData } from "./bundle";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export function getProductPrice(price: PriceData, discount?: number): PriceData {
  if (!discount) return price;

  const original = price.original ?? price.current;
  const originalCents = Math.round(original * 100);
  const currentCents = Math.round((originalCents * (100 - discount)) / 100);

  return { ...price, original, current: currentCents / 100 };
}

export function formatCurrency(amount: number) {
  return usd.format(amount);
}

export function formatCatalogPrice(amount: number, interval?: PriceData["interval"]) {
  if (amount === 0) return "FREE";

  return formatCurrency(amount) + (interval === "month" ? "/mo" : "");
}
