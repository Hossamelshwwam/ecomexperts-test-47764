import { Asset } from "./Asset";

type QuantityVariant = "selection" | "review-panel";

interface QuantityProps {
  variant: QuantityVariant;
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}

const variants = {
  selection: {
    layout:
      "w-20 shrink-0 justify-center gap-2.5 text-sm font-semibold leading-5 max-xs:w-16 max-xs:gap-1 sm:text-base xl:font-medium",
    enabledButton: "bg-bundle-gray-200",
    disabledButton: "border-2 border-bundle-gray-300 bg-white",
    icons: {
      minus: "minus.svg",
      minusDisabled: "minus-muted.svg",
      plus: "plus.svg",
      plusDisabled: "review-plus-muted.svg",
    },
  },
  "review-panel": {
    layout:
      "ml-auto w-[72px] shrink-0 justify-between text-xs font-bold leading-4 sm:text-sm xl:font-semibold",
    enabledButton: "bg-white",
    disabledButton: "border border-bundle-gray-400 bg-bundle-locked",
    icons: {
      minus: "review-minus.svg",
      minusDisabled: "review-minus-muted.svg",
      plus: "review-plus.svg",
      plusDisabled: "review-plus-muted.svg",
    },
  },
};

const buttonStyle =
  "grid size-5 place-items-center rounded-sm p-0 disabled:cursor-not-allowed disabled:opacity-100";

export function Quantity({
  variant,
  value,
  onChange,
  disabled = false,
}: QuantityProps) {
  const quantity = Math.max(0, value);
  const minusDisabled = disabled || quantity === 0;
  const { layout, enabledButton, disabledButton, icons } = variants[variant];

  return (
    <div
      className={`inline-flex items-center py-1 whitespace-nowrap ${layout}`}
    >
      <button
        className={`${buttonStyle} ${minusDisabled ? disabledButton : enabledButton}`}
        type="button"
        disabled={minusDisabled}
        onClick={(event) => {
          event.stopPropagation();
          onChange(Math.max(0, quantity - 1));
        }}
      >
        <Asset
          className="h-[1.6px] w-2"
          name={minusDisabled ? icons.minusDisabled : icons.minus}
        />
      </button>
      <span>{quantity}</span>
      <button
        className={`${buttonStyle} ${disabled ? disabledButton : enabledButton}`}
        type="button"
        disabled={disabled}
        onClick={() => onChange(quantity + 1)}
      >
        <Asset
          className="size-2"
          name={disabled ? icons.plusDisabled : icons.plus}
        />
      </button>
    </div>
  );
}
