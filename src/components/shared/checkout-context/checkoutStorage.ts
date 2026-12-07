import accessories from "../../../data/accessories.json";
import type { ProductData } from "../../../data/bundle";
import cameras from "../../../data/cameras.json";
import defaultCheckout from "../../../data/defaultCheckout.json";
import plan from "../../../data/plan.json";
import sensors from "../../../data/sensors.json";
import type { CheckoutValue } from "./useCheckout";

const storageKey = "bundle-builder.saved-system";

const emptyCheckout: CheckoutValue = {
  cameras: [],
  sensors: [],
  accessories: [],
  plan: [],
};

type CatalogProduct = Pick<ProductData, "id" | "variants">;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function restoreHardware(
  saved: unknown,
  catalog: CatalogProduct[],
): CheckoutValue["cameras"] {
  if (!Array.isArray(saved)) return [];

  const selections: CheckoutValue["cameras"] = [];
  const seen = new Set<string>();

  for (const item of saved as unknown[]) {
    if (!isRecord(item)) continue;

    const { id, variantId, count } = item;
    if (
      typeof id !== "string" ||
      typeof count !== "number" ||
      !Number.isSafeInteger(count) ||
      count <= 0
    )
      continue;

    const product = catalog.find((entry) => entry.id === id);
    if (!product) continue;

    const variants = product.variants;
    const validVariant = variants?.length
      ? variants.some((variant) => variant.id === variantId)
      : variantId === undefined;
    if (!validVariant) continue;

    const key = JSON.stringify([id, variantId]);
    if (seen.has(key)) continue;

    seen.add(key);
    selections.push({
      id,
      variantId: typeof variantId === "string" ? variantId : undefined,
      count,
    });
  }

  return selections;
}

function restorePlan(saved: unknown): CheckoutValue["plan"] {
  if (!Array.isArray(saved)) return [];

  const savedPlan = (saved as unknown[]).find(
    (item) => isRecord(item) && plan.some(({ id }) => id === item.id),
  );
  return isRecord(savedPlan) && typeof savedPlan.id === "string"
    ? [{ id: savedPlan.id }]
    : [];
}

function restoreCheckout(saved: Record<string, unknown>): CheckoutValue {
  return {
    cameras: restoreHardware(saved.cameras, cameras),
    sensors: restoreHardware(saved.sensors, sensors),
    accessories: restoreHardware(saved.accessories, accessories),
    plan: restorePlan(saved.plan),
  };
}

export function seedDefaultCheckout() {
  try {
    if (window.localStorage.getItem(storageKey) === null) {
      saveCheckout(restoreCheckout(defaultCheckout));
    }
  } catch {}
}

export function loadSavedCheckout(): CheckoutValue {
  try {
    const stored = window.localStorage.getItem(storageKey);
    if (stored === null) return restoreCheckout(defaultCheckout);

    const saved: unknown = JSON.parse(stored);
    if (!isRecord(saved)) return emptyCheckout;

    return restoreCheckout(saved);
  } catch {
    return emptyCheckout;
  }
}

export function saveCheckout(value: CheckoutValue) {
  window.localStorage.setItem(
    storageKey,
    JSON.stringify({
      ...value,
      plan: value.plan.map(({ id }) => ({ id, count: 1 })),
    }),
  );
}
