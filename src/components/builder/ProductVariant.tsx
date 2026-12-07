import type { ProductVariantData } from "../../data/bundle";
import { Asset } from "../shared/Asset";

interface ProductVariantProps {
  variant: ProductVariantData;
  selected: boolean;
  onSelect: (variantId: string) => void;
}

export function ProductVariant({
  variant,
  selected,
  onSelect,
}: ProductVariantProps) {
  const size = variant.image ? "w-[65px] px-[3px]" : "px-2";

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={(event) => {
        event.stopPropagation();
        onSelect(variant.id);
      }}
      className={`inline-flex h-[26px] cursor-pointer items-center justify-center rounded-xs py-px text-[11px] font-semibold md:text-[10px] xl:font-medium tracking-[0.6px] text-bundle-ink ring-[.5px] ${size} ${selected ? "bg-bundle-variant-fill ring-bundle-teal" : "ring-bundle-ink"}`}
    >
      {variant.image && (
        <Asset
          className="object-cover"
          name={variant.image}
          width={24}
          height={24}
        />
      )}
      {variant.label}
    </button>
  );
}
