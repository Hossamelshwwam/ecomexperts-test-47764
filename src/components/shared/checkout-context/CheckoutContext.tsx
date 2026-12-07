import { useEffect, useState, type ReactNode } from "react";
import { loadSavedCheckout, seedDefaultCheckout } from "./checkoutStorage";
import { CheckoutContext, type CheckoutValue } from "./useCheckout";

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [value, setValue] = useState<CheckoutValue>(loadSavedCheckout);

  useEffect(seedDefaultCheckout, []);

  return (
    <CheckoutContext.Provider value={{ value, setValue }}>
      {children}
    </CheckoutContext.Provider>
  );
}
