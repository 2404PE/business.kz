import { Code, Factory, Scissors, ShoppingBag, Utensils, Wrench } from "lucide-react";
import type { Category } from "../types";

const ICONS = {
  food: Utensils,
  beauty: Scissors,
  retail: ShoppingBag,
  services: Wrench,
  production: Factory,
  it: Code,
};

/** Illustration of a category. With a label it is announced as an image, otherwise it is decorative. */
export function Cover({ category, label }: { category: Category; label?: string }) {
  const Icon = ICONS[category];
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <div className={`cover cover--${category}`} {...a11y}>
      <Icon size={56} strokeWidth={1.5} aria-hidden />
    </div>
  );
}
