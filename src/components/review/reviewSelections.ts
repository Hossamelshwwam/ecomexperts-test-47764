import accessories from "../../data/accessories.json";
import type { PriceData, ProductData } from "../../data/bundle";
import cameras from "../../data/cameras.json";
import plan from "../../data/plan.json";
import { getProductPrice } from "../../data/pricing";
import sensors from "../../data/sensors.json";
import shippingPlans from "../../data/shipping.json";
import type { QuantityCategory } from "../shared/checkout-context/updateCheckoutQuantity";
import type { CheckoutValue } from "../shared/checkout-context/useCheckout";

type CatalogItem = Pick<
  ProductData,
  "id" | "name" | "image" | "variants" | "price" | "discount"
>;

const hardwareCatalog: Record<QuantityCategory, CatalogItem[]> = {
  cameras,
  sensors,
  accessories,
};
const planCatalog = plan as CatalogItem[];
const groupLabels = {
  cameras: "Cameras",
  sensors: "Sensors",
  accessories: "Accessories",
};

const categories = ["cameras", "sensors", "accessories"] as const;

export interface ReviewSelectionItem {
  id: string;
  variantId?: string;
  name: string;
  image?: string;
  quantity: number;
  price: PriceData;
}

export interface ReviewSelectionGroup {
  category: QuantityCategory;
  label: string;
  items: ReviewSelectionItem[];
}

export interface ReviewPlanSelection {
  id: string;
  name: string;
  image?: string;
  price: PriceData;
}

function getLinePrice(price: PriceData, quantity: number): PriceData {
  const { current, original } = price;

  return {
    ...price,
    current: (Math.round(current * 100) * quantity) / 100,
    original:
      original === undefined
        ? undefined
        : (Math.round(original * 100) * quantity) / 100,
  };
}

function getHardwareGroup(
  category: QuantityCategory,
  selections: CheckoutValue[QuantityCategory],
): ReviewSelectionGroup {
  const items = selections.flatMap(({ id, variantId, count }) => {
    const product = hardwareCatalog[category].find((entry) => entry.id === id);
    if (!product || count <= 0) return [];

    const variant = product.variants?.find((option) => option.id === variantId);

    return [
      {
        id,
        variantId,
        name: variant ? `${product.name} (${variant.label})` : product.name,
        image: variant?.image ?? product.image,
        quantity: count,
        price: getLinePrice(
          getProductPrice(product.price, product.discount),
          count,
        ),
      },
    ];
  });

  return {
    category,
    label: groupLabels[category],
    items,
  };
}

function getSelectedPlan(
  selections: CheckoutValue["plan"],
): ReviewPlanSelection | undefined {
  const selected = planCatalog.find(({ id }) => id === selections[0]?.id);
  if (!selected) return undefined;

  return {
    id: selected.id,
    name: selected.name,
    image: selected.image,
    price: getProductPrice(selected.price, selected.discount),
  };
}

function getTotals(prices: PriceData[]) {
  let currentCents = 0;
  let originalCents = 0;

  for (const price of prices) {
    currentCents += Math.round(price.current * 100);
    originalCents += Math.round((price.original ?? price.current) * 100);
  }

  return {
    current: currentCents / 100,
    original: originalCents / 100,
    savings: (originalCents - currentCents) / 100,
  };
}

export function getReviewSelections(value: CheckoutValue) {
  const groups = categories
    .map((category) => getHardwareGroup(category, value[category]))
    .filter(({ items }) => items.length > 0);

  const plan = getSelectedPlan(value.plan);
  const prices = groups.flatMap(({ items }) => items.map(({ price }) => price));

  const hardwareTotal = getTotals(prices);
  const shippingOption = hardwareTotal.current > 180 ? "free" : "default";
  const shipping =
    groups.length > 0 ? shippingPlans[shippingOption] : undefined;

  if (plan) prices.push(plan.price);
  if (shipping) prices.push(shipping.price);

  return { groups, plan, total: getTotals(prices), shipping };
}
