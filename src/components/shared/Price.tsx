import type { PriceData } from "../../data/bundle";
import { formatCatalogPrice } from "../../data/pricing";

interface PriceProps {
  current: number | string;
  original?: number | string;
  interval?: PriceData["interval"];
  review?: boolean;
}

export function Price({ original, current, interval, review = false }: PriceProps) {
  const currentLabel =
    typeof current === "number" ? formatCatalogPrice(current, interval) : current;
  const originalLabel =
    typeof original === "number" ? formatCatalogPrice(original, interval) : original;
  const priceStyle = review
    ? "text-bundle-purple text-xs font-bold leading-4 sm:text-sm xl:font-semibold tracking-[.07px]"
    : "gap-[3px] text-bundle-price text-sm font-semibold leading-none md:text-base md:font-medium xl:font-normal tracking-[.6px]";
  const originalStyle = review
    ? "text-bundle-gray-600 font-medium"
    : "text-bundle-compare";

  return (
    <span className={`flex flex-col items-end whitespace-nowrap ${priceStyle}`}>
      {originalLabel && <s className={originalStyle}>{originalLabel}</s>}
      <span>{currentLabel}</span>
    </span>
  );
}
