import type { ProductData } from "../../data/bundle";
import { Asset } from "../shared/Asset";
import { ProductCardDetails } from "./ProductCardDetails";
import { useProductCardSelection } from "./useProductCardSelection";

interface ProductCardProps {
  product: ProductData;
  lastOne: boolean;
}

export function ProductCard({ product, lastOne }: ProductCardProps) {
  const {
    isSelected,
    image,
    selectedVariantIds,
    activeVariantLabel,
    quantity,
    handleCardClick,
    handleQuantity,
    selectVariant,
  } = useProductCardSelection(product);
  const cardStyle = isSelected ? "ring-2 ring-bundle-selection" : "";
  const { discount } = product;
  const hasDiscount = discount !== undefined && discount > 0;

  return (
    <article
      className={`relative flex min-w-0 items-center overflow-hidden rounded-[10px] bg-white p-[11px] max-xs:gap-2.5 gap-[13px] w-full ${cardStyle} ${hasDiscount && !image ? "pt-[34px]" : ""} ${lastOne && "md:last:col-span-full md:last:w-full md:last:justify-self-center md:last:max-w-90"}`}
      onClick={handleCardClick}
    >
      {image && (
        <div className="grid place-items-center">
          <Asset
            className="object-cover max-xs:h-auto size-[100px]"
            name={image}
          />
        </div>
      )}
      {hasDiscount && (
        <span className="absolute top-[11px] left-[11px] rounded-[10px] bg-bundle-purple px-1.5 py-0.5 text-[11px] font-bold leading-[15px] sm:text-xs xl:font-semibold whitespace-nowrap text-white">
          {discount === 100 ? "FREE" : `Save ${discount}%`}
        </span>
      )}
      <ProductCardDetails
        product={product}
        selectedVariantIds={selectedVariantIds}
        activeVariantLabel={activeVariantLabel}
        quantity={quantity}
        onSelectVariant={selectVariant}
        onQuantityChange={handleQuantity}
      />
    </article>
  );
}
