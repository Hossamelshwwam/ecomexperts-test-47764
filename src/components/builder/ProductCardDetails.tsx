import type { ProductData } from "../../data/bundle";
import { getProductPrice } from "../../data/pricing";
import { Price } from "../shared/Price";
import { Quantity } from "../shared/Quantity";
import { ProductVariant } from "./ProductVariant";

interface ProductCardDetailsProps {
  product: ProductData;
  selectedVariantIds: (string | undefined)[];
  activeVariantLabel?: string;
  quantity?: number;
  onSelectVariant: (variantId: string) => void;
  onQuantityChange: (quantity: number) => void;
}

export function ProductCardDetails({
  product,
  selectedVariantIds,
  activeVariantLabel,
  quantity,
  onSelectVariant,
  onQuantityChange,
}: ProductCardDetailsProps) {
  const { variants } = product;
  const quantityLabel = activeVariantLabel
    ? `Quantity for ${activeVariantLabel}`
    : "Quantity";

  return (
    <div className={`flex min-w-0 flex-col w-auto flex-1 gap-2`}>
      <div className="grid gap-2 tracking-[.6px]">
        <h3 className="text-sm font-bold leading-tight sm:text-base xl:font-semibold xl:leading-none text-bundle-ink">
          {product.name}
        </h3>
        <p className="text-[13px] font-medium leading-[18px] md:text-xs md:leading-4 text-bundle-ink/75">
          {product.description} <br />
          <a
            href="#"
            target="_blank"
            onClick={(event) => event.stopPropagation()}
            className={`whitespace-nowrap text-bundle-link underline`}
          >
            Learn More
          </a>
        </p>
      </div>
      {variants && variants.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {variants.map((variant) => (
            <ProductVariant
              key={variant.id}
              variant={variant}
              selected={selectedVariantIds.includes(variant.id)}
              onSelect={onSelectVariant}
            />
          ))}
        </div>
      )}
      <div className={`flex items-center justify-between gap-2.5 max-xs:gap-1`}>
        {quantity !== undefined && (
          <div
            className="flex flex-col"
            role="group"
            aria-label={quantityLabel}
            onClick={(event) => event.stopPropagation()}
          >
            {activeVariantLabel && (
              <span className="text-[11px] font-semibold text-bundle-label md:text-[10px] xl:font-medium">
                {quantityLabel}
              </span>
            )}
            <Quantity
              variant="selection"
              value={quantity}
              onChange={onQuantityChange}
            />
          </div>
        )}
        <Price {...getProductPrice(product.price, product.discount)} />
      </div>
    </div>
  );
}
