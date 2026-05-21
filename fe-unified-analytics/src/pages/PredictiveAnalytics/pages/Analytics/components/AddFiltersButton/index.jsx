import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Filter, Search, X, Check } from "lucide-react";

import {
  Wrapper,
  Trigger,
  Popover,
  SectionHeader,
  SectionDivider,
  Item,
  SearchRow,
  SearchInput,
  BackRow,
  EmptyMsg,
} from "./styles";

const sortStrings = (a, b) => String(a).localeCompare(String(b));

/**
 * Resolve the option list for a single section item based on its optionsSource.
 *  - "suggestions:<key>" → suggestions[key] (uniqued + sorted strings)
 *  - "static:*"          → item.staticOptions
 *  - "managers"          → [{ value: manager_id, label: manager_name }]
 *  - "recruiters"        → [{ value: id, label: name }]
 *
 * Returns an array of { value, label }. For string-only lists value === label.
 */
const resolveOptionsForItem = (item, { suggestions, managers, recruiters }) => {
  if (!item?.optionsSource) return [];

  if (item.optionsSource.startsWith("static:")) {
    return (item.staticOptions || []).map((v) => ({ value: v, label: v }));
  }

  if (item.optionsSource === "managers") {
    return (managers || [])
      .filter((m) => !!m.manager_id || !!m.id)
      .map((m) => ({
        value: String(m.manager_id ?? m.id),
        label: m.manager_name || m.name || m.email || String(m.manager_id ?? m.id),
      }))
      .sort((a, b) => sortStrings(a.label, b.label));
  }

  if (item.optionsSource === "recruiters") {
    return (recruiters || [])
      .filter((r) => !!r.id)
      .map((r) => ({
        value: String(r.id),
        label: r.name || r.email || String(r.id),
      }))
      .sort((a, b) => sortStrings(a.label, b.label));
  }

  if (item.optionsSource.startsWith("suggestions:")) {
    const key = item.optionsSource.split(":")[1];
    const raw = suggestions?.[key];
    if (!Array.isArray(raw)) return [];
    return [...new Set(raw.filter(Boolean))]
      .sort(sortStrings)
      .map((v) => ({ value: String(v), label: String(v) }));
  }

  return [];
};

/**
 * Find the human label for a currently-applied value on a given item — used to
 * decorate the parent menu entry with the active selection.
 */
const findLabelForValue = (options, value) => {
  if (value === null || value === undefined || value === "") return null;
  const match = options.find((o) => o.value === String(value));
  return match?.label ?? String(value);
};

const AddFiltersButton = ({
  sections,
  onFilterChange,
  // Backward-compat alias from previous stub API:
  onSelect,
  value = {}, // current localFilters map: { [field]: value }
  suggestions = {},
  managers = [],
  recruiters = [],
}) => {
  const [isOpen, setOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(null); // current drill-in item
  const [search, setSearch] = useState("");
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handler = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
        setActiveItem(null);
        setSearch("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [isOpen]);

  const emitChange = (field, nextValue) => {
    onFilterChange?.({ field, value: nextValue });
    // Preserve the older onSelect signature so any existing callers still work.
    onSelect?.({ field, value: nextValue });
  };

  const activeOptions = useMemo(() => {
    if (!activeItem) return [];
    return resolveOptionsForItem(activeItem, { suggestions, managers, recruiters });
  }, [activeItem, suggestions, managers, recruiters]);

  const filteredOptions = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return activeOptions;
    return activeOptions.filter((o) => o.label.toLowerCase().includes(term));
  }, [activeOptions, search]);

  const handleItemClick = (item) => {
    setActiveItem(item);
    setSearch("");
  };

  const handleLeafClick = (option) => {
    if (!activeItem?.field) return;
    emitChange(activeItem.field, option.value);
    setOpen(false);
    setActiveItem(null);
    setSearch("");
  };

  const handleClearItem = (item, e) => {
    e.stopPropagation();
    emitChange(item.field, null);
  };

  // Count of items in the trigger label (active filters)
  const appliedCount = useMemo(() => {
    if (!sections?.length) return 0;
    return sections.reduce((acc, section) => {
      return (
        acc +
        section.items.filter((it) => {
          const v = value?.[it.field];
          return v !== undefined && v !== null && v !== "";
        }).length
      );
    }, 0);
  }, [sections, value]);

  if (!sections?.length) return null;

  return (
    <Wrapper ref={wrapperRef}>
      <Trigger type="button" onClick={() => setOpen((o) => !o)}>
        <Filter size={14} strokeWidth={2} />
        Add filters
        {appliedCount > 0 ? ` (${appliedCount})` : ""}
      </Trigger>
      {isOpen && (
        <Popover>
          {activeItem ? (
            <>
              <BackRow
                type="button"
                onClick={() => {
                  setActiveItem(null);
                  setSearch("");
                }}
              >
                <ChevronLeft size={14} />
                {activeItem.label}
              </BackRow>
              {activeItem.hasSearch && (
                <SearchRow>
                  <Search size={12} color="#94A3B8" />
                  <SearchInput
                    autoFocus
                    placeholder={`Search ${activeItem.label.toLowerCase()}`}
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </SearchRow>
              )}
              {filteredOptions.length ? (
                filteredOptions.map((option) => {
                  const isSelected =
                    value?.[activeItem.field] !== undefined &&
                    value?.[activeItem.field] !== null &&
                    String(value[activeItem.field]) === option.value;
                  return (
                    <Item key={option.value} type="button" onClick={() => handleLeafClick(option)}>
                      <span>{option.label}</span>
                      {isSelected && <Check size={14} color="#303F9F" />}
                    </Item>
                  );
                })
              ) : (
                <EmptyMsg>No options</EmptyMsg>
              )}
            </>
          ) : (
            sections.map((section, sIdx) => (
              <div key={section.id}>
                {sIdx > 0 && <SectionDivider />}
                <SectionHeader>{section.label}</SectionHeader>
                {section.items.map((item) => {
                  const currentValue = value?.[item.field];
                  const isApplied =
                    currentValue !== undefined && currentValue !== null && currentValue !== "";
                  const options = isApplied
                    ? resolveOptionsForItem(item, { suggestions, managers, recruiters })
                    : null;
                  const currentLabel = isApplied
                    ? findLabelForValue(options, currentValue)
                    : null;
                  return (
                    <Item key={item.id} type="button" onClick={() => handleItemClick(item)}>
                      <span>
                        {item.label}
                        {currentLabel ? (
                          <span style={{ color: "#303F9F", marginLeft: 6 }}>
                            {`: ${currentLabel}`}
                          </span>
                        ) : null}
                      </span>
                      {isApplied ? (
                        <X
                          size={14}
                          color="#94A3B8"
                          onClick={(e) => handleClearItem(item, e)}
                        />
                      ) : (
                        <ChevronRight size={14} color="#94A3B8" />
                      )}
                    </Item>
                  );
                })}
              </div>
            ))
          )}
        </Popover>
      )}
    </Wrapper>
  );
};

export default AddFiltersButton;
