import type { ProductData } from "../../../data/bundle";
import catalog from "../../../data/accessories.json";
import { Asset } from "../../shared/Asset";
import { ProductCard } from "../ProductCard";
import { StepSelectionIndicator } from "./StepSelectionIndicator";

const items = catalog as ProductData[];

interface ProtectionStepProps {
  expanded: boolean;
  selectedCount: number;
  onOpen: () => void;
}

export function ProtectionStep({ expanded, selectedCount, onOpen }: ProtectionStepProps) {
  const dividerStyle = expanded
    ? "before:bg-bundle-ink"
    : "before:bg-bundle-ink after:absolute after:inset-x-0 after:-bottom-px after:h-px after:bg-bundle-ink after:content-['']";

  return (
    <section
      data-category="accessories"
      className={`flex flex-col gap-[5px] ${expanded ? "rounded-[10px] bg-bundle-fill pt-[15px]" : ""}`}
    >
      <p
        className={`px-[15px] leading-none font-semibold tracking-[1.6px] xl:font-medium text-bundle-label uppercase ${expanded ? "text-xs" : "text-[10px]"}`}
      >
        Step 4 of 4
      </p>
      <div
        className={`relative flex flex-col gap-[15px] px-[15px] py-5 before:absolute before:inset-x-0 before:top-0 before:h-px before:content-[''] ${dividerStyle}`}
      >
        <h2>
          <button
            type="button"
            aria-expanded={expanded}
            onClick={onOpen}
            className="flex w-full cursor-pointer items-center justify-between gap-[3px] rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bundle-purple"
          >
            <span className="flex items-center gap-2">
              <span
                className={`grid w-[26px] shrink-0 place-items-center h-[26px]`}
              >
                <Asset name="step-protection.svg" />
              </span>
              <span className="text-lg font-bold leading-none sm:text-xl xl:text-[22px] xl:font-semibold">
                Add extra protection
              </span>
            </span>
            <StepSelectionIndicator
              expanded={expanded}
              selectedCount={selectedCount}
            />
          </button>
        </h2>
        {expanded && (
          <div>
            <div className="flex flex-col items-center gap-[15px]">
              <div className="grid w-full grid-cols-2 gap-[15px] max-md:grid-cols-1">
                {items.map((item, index) => {
                  const lastItem =
                    items.length - 1 === index && index % 2 === 0;
                  return (
                    <ProductCard
                      key={item.id}
                      product={item}
                      lastOne={lastItem}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
