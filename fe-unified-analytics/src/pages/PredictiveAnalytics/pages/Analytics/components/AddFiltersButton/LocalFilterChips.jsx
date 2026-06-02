import React, { useMemo } from "react";
import { X } from "lucide-react";

import { ChipRow, FilterChip, ChipClose } from "./styles";

/**
 * Renders a row of currently-applied local filter chips, mirroring the
 * AdvancedFilters chip UI. Each chip shows the human label and a close affordance
 * that clears the filter via `onFilterChange({ field, value: null })`.
 *
 * Resolves the human label for each value by walking the section/item configs:
 *  - static options: match against staticOptions[*].value or string
 *  - managers/recruiters: match against passed-in lists
 *  - suggestions: option value === label so we render the value directly
 */
const resolveOptionLabel = ({ item, value, suggestions, managers, recruiters }) => {
  if (value === null || value === undefined || value === "") return null;
  const v = String(value);
  if (!item) return v;

  if (item.optionsSource?.startsWith("static:")) {
    const match = (item.staticOptions || []).find((o) =>
      typeof o === "object" ? String(o.value) === v : String(o) === v
    );
    if (match) return typeof match === "object" ? match.label : match;
    return v;
  }
  if (item.optionsSource === "managers") {
    const m = (managers || []).find((x) => String(x.manager_id ?? x.id) === v);
    return m?.manager_name || m?.name || m?.email || v;
  }
  if (item.optionsSource === "recruiters") {
    const r = (recruiters || []).find((x) => String(x.id) === v);
    return r?.name || r?.email || v;
  }
  // suggestions: value === label
  return v;
};

const LocalFilterChips = ({
  sections,
  value,
  suggestions,
  managers,
  recruiters,
  onFilterChange,
}) => {
  const chips = useMemo(() => {
    if (!sections?.length || !value) return [];
    const out = [];
    sections.forEach((section) => {
      section.items.forEach((item) => {
        const v = value[item.field];
        if (v === null || v === undefined || v === "") return;
        out.push({
          field: item.field,
          label: item.label,
          valueLabel: resolveOptionLabel({
            item,
            value: v,
            suggestions,
            managers,
            recruiters,
          }),
        });
      });
    });
    return out;
  }, [sections, value, suggestions, managers, recruiters]);

  if (!chips.length) return null;

  return (
    <ChipRow>
      {chips.map((c) => (
        <FilterChip key={c.field}>
          {c.label}: {c.valueLabel}
          <ChipClose
            type="button"
            aria-label={`Remove ${c.label} filter`}
            onClick={() => onFilterChange?.({ field: c.field, value: null })}
          >
            <X size={12} />
          </ChipClose>
        </FilterChip>
      ))}
    </ChipRow>
  );
};

export default LocalFilterChips;
