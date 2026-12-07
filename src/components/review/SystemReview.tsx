import { ReviewGroup } from "./ReviewGroup";
import { ReviewPlan } from "./ReviewPlan";
import { ReviewRow } from "./ReviewRow";
import { ReviewTotal } from "./ReviewTotal";
import { groupStyle } from "./reviewStyles";
import { useSystemReview } from "./useSystemReview";

export function SystemReview() {
  const { groups, plan, shipping, total, changeQuantity, saveSystem, saveMessage } =
    useSystemReview();

  return (
    <aside
      className="w-full xl:max-w-100 rounded-[10px_10px_10px_0] bg-bundle-fill pt-[15px]"
      aria-labelledby="review-title"
    >
      <p className="px-[15px] text-xs font-semibold leading-none xl:font-medium tracking-[1.6px] text-bundle-label uppercase">
        Review
      </p>
      <div className="mt-[5px] flex flex-col gap-2.5 px-5 pt-5 pb-[31px] max-xs:px-3.5">
        <header className="grid gap-[5px] tracking-[.6px]">
          <h1
            id="review-title"
            className="text-lg font-bold leading-none sm:text-xl xl:text-[22px] xl:font-semibold text-bundle-ink"
          >
            Your security system
          </h1>
          <p className="text-[13px] font-medium leading-[18px] sm:text-sm text-bundle-ink/75">
            Review your personalized protection system designed to keep what
            matters most safe.
          </p>
        </header>

        <div className="flex flex-col gap-2.5">
          {groups.length === 0 && !plan && (
            <p className={`text-[13px] text-bundle-label sm:text-sm ${groupStyle}`}>
              No items selected yet.
            </p>
          )}
          {groups.map((group) => (
            <ReviewGroup
              key={group.category}
              group={group}
              onQuantityChange={changeQuantity}
            />
          ))}
          {plan && <ReviewPlan {...plan} />}
          {shipping && (
            <ul className={`list-none ${groupStyle}`}>
              <ReviewRow item={shipping} />
            </ul>
          )}
        </div>

        <ReviewTotal {...total} onSave={saveSystem} saveMessage={saveMessage} />
      </div>
    </aside>
  );
}
