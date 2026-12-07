import type { PriceData } from "../../data/bundle";
import { Asset } from "../shared/Asset";
import { Price } from "../shared/Price";
import { Quantity } from "../shared/Quantity";

const thumbnailSizes: Partial<Record<string, string>> = {
  "motion-sensor": "size-[76%]",
  "sense-hub": "size-[83.33%]",
  shipping: "size-[29px]",
  "free-shipping": "size-[29px]",
};

interface ReviewRowProps {
  item: {
    id: string;
    name: string;
    image?: string;
    price: PriceData;
  };
  alignTop?: boolean;
  quantityControl?: {
    value: number;
    onChange: (quantity: number) => void;
  };
}

export function ReviewRow({
  item,
  alignTop = false,
  quantityControl,
}: ReviewRowProps) {
  const thumbnailSize = thumbnailSizes[item.id] ?? "size-full";
  const thumbnailHeight = item.id === "sense-hub" ? "h-10" : "h-[41px]";

  return (
    <li
      className={`flex gap-4 max-xs:gap-2 ${alignTop ? "items-start" : "items-center"}`}
    >
      <div className="flex min-w-0 flex-auto items-center gap-3 text-[13px] font-semibold leading-4 sm:text-sm xl:font-medium tracking-[.07px] max-xs:gap-[7px]">
        {item.image && (
          <span
            className={`grid w-[41px] flex-[0_0_41px] place-items-center overflow-hidden rounded-[5px] bg-white ${thumbnailHeight}`}
          >
            <Asset
              className={`object-cover ${thumbnailSize}`}
              name={item.image}
            />
          </span>
        )}
        <span>{item.name}</span>
        {quantityControl && (
          <Quantity variant="review-panel" {...quantityControl} />
        )}
      </div>
      <Price {...item.price} review />
    </li>
  );
}
