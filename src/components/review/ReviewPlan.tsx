import { Asset } from "../shared/Asset";
import { Price } from "../shared/Price";
import type { ReviewPlanSelection } from "./reviewSelections";
import { groupStyle, groupTitleStyle } from "./reviewStyles";

export function ReviewPlan({ id, name, image, price }: ReviewPlanSelection) {
  const highlight =
    id === "cam-unlimited" && name.endsWith(" Unlimited")
      ? "Unlimited"
      : undefined;
  const planName = highlight ? name.slice(0, -(highlight.length + 1)) : name;

  return (
    <section className={groupStyle} aria-label="Plan">
      <h2 className={groupTitleStyle}>Plan</h2>
      <div className="flex items-start justify-between">
        <p className="flex items-center gap-[3px] text-sm font-semibold leading-none sm:text-base xl:font-bold tracking-[-.032px] text-black">
          {image && <Asset className="h-[23.704px] w-5" name={image} />}
          <span>
            {planName}
            {highlight && (
              <>
                {" "}
                <strong className="font-semibold text-bundle-purple xl:font-bold">
                  {highlight}
                </strong>
              </>
            )}
          </span>
        </p>
        <Price {...price} review />
      </div>
    </section>
  );
}
