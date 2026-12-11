import { useSettings } from "../context/SettingsContext";
import { CATEGORIES, LISTING_TYPES } from "../types";
import { SORTS, type Filters } from "../utils/filters";
import { Button } from "./Button";
import { Field } from "./Field";

interface FilterBarProps {
  filters: Filters;
  onChange: (change: Partial<Filters>) => void;
  onReset: () => void;
}

export function FilterBar({ filters, onChange, onReset }: FilterBarProps) {
  const { t } = useSettings();
  return (
    <form role="search" className="filters" aria-label={t("filters")} onSubmit={(event) => event.preventDefault()}>
      <Field
        label={t("search")}
        name="search"
        type="search"
        placeholder={t("searchPlaceholder")}
        value={filters.search}
        onChange={(search) => onChange({ search })}
      />
      <Field as="select" label={t("type")} name="type" value={filters.type} onChange={(type) => onChange({ type })}>
        <option value="">{t("any")}</option>
        {LISTING_TYPES.map((type) => (
          <option key={type} value={type}>{t(`type_${type}`)}</option>
        ))}
      </Field>
      <Field as="select" label={t("category")} name="category" value={filters.category} onChange={(category) => onChange({ category })}>
        <option value="">{t("any")}</option>
        {CATEGORIES.map((category) => (
          <option key={category} value={category}>{t(`category_${category}`)}</option>
        ))}
      </Field>
      <Field
        as="select"
        label={t("sort")}
        name="sort"
        value={filters.sort}
        onChange={(value) => onChange({ sort: SORTS.find((sort) => sort === value) })}
      >
        {SORTS.map((sort) => (
          <option key={sort} value={sort}>{t(`sort_${sort}`)}</option>
        ))}
      </Field>
      <Button variant="secondary" onClick={onReset}>{t("reset")}</Button>
    </form>
  );
}
