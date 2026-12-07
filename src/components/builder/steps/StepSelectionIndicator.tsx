import { Asset } from "../../shared/Asset";

interface StepSelectionIndicatorProps {
  expanded: boolean;
  selectedCount: number;
}

export function StepSelectionIndicator({
  expanded,
  selectedCount,
}: StepSelectionIndicatorProps) {
  return (
    <span className="flex shrink-0 items-center gap-1 text-xs font-semibold leading-4 sm:text-sm xl:font-medium whitespace-nowrap text-bundle-purple">
      {expanded && <span>{selectedCount} selected</span>}
      <Asset
        name={expanded ? "chevron-up.svg" : "chevron-down.svg"}
        width="12"
        height="12"
      />
    </span>
  );
}
