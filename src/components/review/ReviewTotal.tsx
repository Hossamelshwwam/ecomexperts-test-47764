import { formatCurrency } from "../../data/pricing";
import { Asset } from "../shared/Asset";

interface ReviewTotalProps {
  current: number;
  original: number;
  savings: number;
  onSave: () => void;
  saveMessage?: string;
}

export function ReviewTotal({
  current,
  original,
  savings,
  onSave,
  saveMessage,
}: ReviewTotalProps) {
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between">
        <Asset
          name="satisfaction-guarantee.png"
          alt="100% Wyze satisfaction guarantee"
          width="78"
          height="78"
        />
        <div className="flex flex-col items-end gap-2">
          {current > 0 && (
            <p className="grid h-[18px] place-items-center rounded-[3px] bg-bundle-purple px-2 text-[11px] font-semibold leading-3 sm:text-xs xl:font-medium tracking-[-.6px] whitespace-nowrap text-white">
              Financing available
            </p>
          )}
          <p className="flex items-baseline gap-2 whitespace-nowrap" aria-live="polite">
            {savings > 0 && (
              <s className="text-base font-medium leading-5 sm:text-lg tracking-[.045px] text-bundle-gray-600">
                {formatCurrency(original)}
              </s>
            )}
            <strong className="text-xl font-bold leading-7 sm:text-2xl sm:leading-8 tracking-[-.03px] text-bundle-purple">
              {formatCurrency(current)}
            </strong>
          </p>
        </div>
      </div>
      <div className="mt-3.5 grid gap-1 text-center">
        {savings > 0 && (
          <p className="text-[11px] font-semibold leading-3 sm:text-xs tracking-[-.056px] text-bundle-teal">
            Congrats! You&rsquo;re saving {formatCurrency(savings)} on your security bundle!
          </p>
        )}
        <button
          className="min-h-12 rounded-sm bg-bundle-purple px-4 py-[13px] font-checkout text-base font-semibold leading-[22px] sm:text-[17px] xl:font-bold text-white disabled:opacity-100"
          type="button"
          disabled
        >
          Checkout
        </button>
      </div>
      <button
        type="button"
        onClick={onSave}
        className="mt-2 self-center cursor-pointer font-gilroy-italic text-[13px] leading-[17px] tracking-[-.016px] sm:text-sm text-bundle-label italic underline [font-synthesis:style] [text-decoration-skip-ink:none]"
      >
        Save my system for later
      </button>
      <p className="text-center text-xs text-bundle-label" role="status">
        {saveMessage}
      </p>
    </div>
  );
}
