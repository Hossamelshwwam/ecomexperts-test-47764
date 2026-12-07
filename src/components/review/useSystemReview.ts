import { useState } from "react";
import { saveCheckout } from "../shared/checkout-context/checkoutStorage";
import {
  updateCheckoutQuantity,
  type QuantityCategory,
} from "../shared/checkout-context/updateCheckoutQuantity";
import { useCheckout, type CheckoutValue } from "../shared/checkout-context/useCheckout";
import {
  getReviewSelections,
  type ReviewSelectionItem,
} from "./reviewSelections";

type SaveFeedback = { value: CheckoutValue; message: string };

type SelectionId = Pick<ReviewSelectionItem, "id" | "variantId">;

export function useSystemReview() {
  const { value, setValue } = useCheckout();
  const selection = getReviewSelections(value);
  const [saveFeedback, setSaveFeedback] = useState<SaveFeedback>();

  function saveSystem() {
    try {
      saveCheckout(value);
      setSaveFeedback({ value, message: "System saved." });
    } catch {
      setSaveFeedback({ value, message: "Could not save your system." });
    }
  }

  function changeQuantity(
    category: QuantityCategory,
    { id, variantId }: SelectionId,
    quantity: number,
  ) {
    setValue((current) =>
      updateCheckoutQuantity(current, category, id, variantId, quantity),
    );
  }

  return {
    ...selection,
    changeQuantity,
    saveSystem,
    saveMessage: saveFeedback?.value === value ? saveFeedback.message : undefined,
  };
}
