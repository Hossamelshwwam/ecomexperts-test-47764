import { ReviewRow } from "./ReviewRow";
import type { ReviewSelectionGroup, ReviewSelectionItem } from "./reviewSelections";
import { groupStyle, groupTitleStyle } from "./reviewStyles";

interface ReviewGroupProps {
  group: ReviewSelectionGroup;
  onQuantityChange: (
    category: ReviewSelectionGroup["category"],
    item: ReviewSelectionItem,
    quantity: number,
  ) => void;
}

export function ReviewGroup({ group, onQuantityChange }: ReviewGroupProps) {
  const { category, label, items } = group;
  const cameras = category === "cameras";
  const rowGap = cameras ? "gap-3" : category === "sensors" ? "gap-2" : "";

  return (
    <section className={groupStyle} aria-label={label}>
      <h2 className={groupTitleStyle}>{label}</h2>
      <ul className={`flex list-none flex-col ${rowGap}`}>
        {items.map((item) => (
          <ReviewRow
            key={JSON.stringify([item.id, item.variantId])}
            item={item}
            alignTop={cameras}
            quantityControl={{
              value: item.quantity,
              onChange: (quantity) => onQuantityChange(category, item, quantity),
            }}
          />
        ))}
      </ul>
    </section>
  );
}
