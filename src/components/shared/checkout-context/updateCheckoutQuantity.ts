import type { CheckoutValue } from "./useCheckout";

export type QuantityCategory = Exclude<keyof CheckoutValue, "plan">;

export function updateCheckoutQuantity(
  current: CheckoutValue,
  category: QuantityCategory,
  id: string,
  variantId: string | undefined,
  quantity: number,
): CheckoutValue {
  const items = current[category];
  const index = items.findIndex(
    (item) => item.id === id && item.variantId === variantId,
  );

  if (index === -1) {
    if (quantity <= 0) return current;

    return {
      ...current,
      [category]: [...items, { id, variantId, count: quantity }],
    };
  }

  if (items[index].count === quantity) return current;

  return {
    ...current,
    [category]: quantity <= 0
      ? items.filter((_, itemIndex) => itemIndex !== index)
      : items.map((item, itemIndex) => (
          itemIndex === index ? { ...item, count: quantity } : item
        )),
  };
}
