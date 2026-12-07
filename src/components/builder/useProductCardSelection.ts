import { useState } from "react";
import type { ProductData } from "../../data/bundle";
import { updateCheckoutQuantity } from "../shared/checkout-context/updateCheckoutQuantity";
import { useCheckout } from "../shared/checkout-context/useCheckout";

export function useProductCardSelection(product: ProductData) {
  const { value, setValue } = useCheckout();
  const [activeVariantId, setActiveVariantId] = useState<string>();
  const { category, id, variants } = product;

  const productSelections = value[category].filter((item) => item.id === id);
  const preferredVariantId = activeVariantId ?? productSelections[0]?.variantId;
  const activeVariant =
    variants?.find((variant) => variant.id === preferredVariantId) ?? variants?.[0];
  const variantId = activeVariant?.id;

  const quantity = category === "plan"
    ? undefined
    : value[category].find((item) => item.id === id && item.variantId === variantId)?.count ?? 0;

  function selectPlan() {
    setValue((current) => (
      current.plan.some((item) => item.id === id)
        ? current
        : { ...current, plan: [{ id }] }
    ));
  }

  function handleQuantity(quantity: number) {
    if (category === "plan") return;

    setValue((current) =>
      updateCheckoutQuantity(current, category, id, variantId, quantity),
    );
  }

  return {
    isSelected: productSelections.length > 0,
    image: preferredVariantId
      ? activeVariant?.image ?? product.image
      : product.image ?? activeVariant?.image,
    selectedVariantIds: productSelections.map((item) => item.variantId),
    activeVariantLabel: activeVariant?.label,
    quantity,
    handleCardClick: category === "plan" ? selectPlan : undefined,
    handleQuantity,
    selectVariant: setActiveVariantId,
  };
}
