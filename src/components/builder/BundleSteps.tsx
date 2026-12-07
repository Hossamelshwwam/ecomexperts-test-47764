import { useState } from "react";
import { useCheckout, type CheckoutValue } from "../shared/checkout-context/useCheckout";
import { CamerasStep } from "./steps/CamerasStep";
import { PlanStep } from "./steps/PlanStep";
import { ProtectionStep } from "./steps/ProtectionStep";
import { SensorsStep } from "./steps/SensorsStep";

type StepId = "cameras" | "plan" | "sensors" | "protection";

function countSelectedProducts(selections: CheckoutValue[keyof CheckoutValue]) {
  return new Set(selections.map(({ id }) => id)).size;
}

export function BundleSteps() {
  const { value } = useCheckout();
  const [expandedStepId, setExpandedStepId] = useState<StepId>("cameras");

  return (
    <div className="flex w-full flex-col gap-[13px]">
      <CamerasStep
        expanded={expandedStepId === "cameras"}
        selectedCount={countSelectedProducts(value.cameras)}
        onOpen={() => setExpandedStepId("cameras")}
        onNext={() => setExpandedStepId("plan")}
      />
      <PlanStep
        expanded={expandedStepId === "plan"}
        selectedCount={countSelectedProducts(value.plan)}
        onOpen={() => setExpandedStepId("plan")}
        onNext={() => setExpandedStepId("sensors")}
      />
      <SensorsStep
        expanded={expandedStepId === "sensors"}
        selectedCount={countSelectedProducts(value.sensors)}
        onOpen={() => setExpandedStepId("sensors")}
        onNext={() => setExpandedStepId("protection")}
      />
      <ProtectionStep
        expanded={expandedStepId === "protection"}
        selectedCount={countSelectedProducts(value.accessories)}
        onOpen={() => setExpandedStepId("protection")}
      />
    </div>
  );
}
