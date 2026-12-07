import {
  createContext,
  useContext,
  type Dispatch,
  type SetStateAction,
} from "react";

interface CheckoutSelection {
  id: string;
  variantId?: string;
}

interface CountedCheckoutSelection extends CheckoutSelection {
  count: number;
}

export interface CheckoutValue {
  cameras: CountedCheckoutSelection[];
  sensors: CountedCheckoutSelection[];
  accessories: CountedCheckoutSelection[];
  plan: CheckoutSelection[];
}

interface CheckoutContextValue {
  value: CheckoutValue;
  setValue: Dispatch<SetStateAction<CheckoutValue>>;
}

export const CheckoutContext = createContext<CheckoutContextValue | null>(null);

export function useCheckout() {
  const context = useContext(CheckoutContext);

  if (!context) {
    throw new Error("useCheckout must be used within a CheckoutProvider.");
  }

  return context;
}
