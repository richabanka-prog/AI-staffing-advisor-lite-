import React, { useEffect, useMemo, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import {
  AdvancedFilterContainer,
  MoreFilter,
} from "../AdvancedFilters/styles";
import { FilterContainerWithPanel } from "./styles";

import FilterLabel from "../common/FilterLabel";
import Icon from "../common/Icon";
import FilterPanel from "../FilterPanel";
import AutocompleteSearch from "../common/AutocompleteSearch";
import MultiSelect from "../common/Multiselect";

import {
  EXPANSIONS_TYPES,
  PUBLISHER_TYPES,
  STRING_SEPARATOR,
} from "../../constants/AppConstants";
import {
  getSuggestions,
  buildParams,
  isJobFilter,
  buildJobFilterPayload,
} from "../AdvancedFilters/helpers";
import { useFetchPublishers } from "../../api/publishers";
import { useFetchJobsSuggestions } from "../../api/jobs";
import Mixpanel from "../../services/MixPanel";
import { getScreenName, removeDuplicateOptions } from "../../utils/helpers";
import { useGlobalDataStore, useGlobalFiltersStore } from "../../stores/global";

const MULTISELECT_FILTERS = [
  {
    name: "Publisher type",
    placeholder: "Search publishers",
    options: PUBLISHER_TYPES,
  },
  {
    name: "Expansion status",
    placeholder: "Search expansions",
    options: EXPANSIONS_TYPES,
  },
];

const EXTENDED_FILTERS = [
  { title: "is" },
  { title: "is not" }
];

const AdvancedFiltersNew = ({
  filters,
  className,
  disabled,
  value,
  fetchSuggestionsFromParent = false,
  suggestionsFromParent = [],
  onExternalSearchChange,
  onChange,
}) => {
  const {
    globalFilters,
    currentProduct,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
      currentProduct: state.currentProduct,
    }))
  );

  const { hierarchy } = useGlobalDataStore(
    useShallow((state) => ({
      hierarchy: state.hierarchy,
    }))
  );

  const filterOptions = useMemo(
    () => filters?.filter((item) => !!item.enabled) || [],
    [filters]
  );

  const selectedFilters = value ?? [];

  const multiselectSelections = useMemo(() => {
    const multiSelects = (value ?? []).filter((item) =>
      !!MULTISELECT_FILTERS.find((i) => i.name === item.key)
    );
    if (!multiSelects?.length) return {};
    return multiSelects.reduce((acc, item) => {
      const entry = MULTISELECT_FILTERS.find((i) => i.name === item.key);
      const options = entry.options.filter((option) =>
        item.value.split(STRING_SEPARATOR).includes(option.value)
      );
      return { ...acc, [item.key]: options };
    }, {});
  }, [value]);

  const availableFilterOptions = useMemo(
    () =>
      filterOptions.filter(
        (f) => !selectedFilters.some((s) => s.key === f.name)
      ),
    [filterOptions, selectedFilters]
  );

  const [panelMode, setPanelMode] = useState(null);
  const [currentFilter, setCurrentFilter] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [optionsSearchText, setOptionsSearchText] = useState("");
  const [clickedLabel, setClickedLabel] = useState(null);
  const [clickedLabelIndex, setClickedLabelIndex] = useState(0);

  const containerRef = useRef(null);

  const PANEL_WIDTH_REM = 36;
  const VIEWPORT_PADDING_PX = 16;

  const getPanelPosition = () => {
    const nodes = containerRef.current?.childNodes;
    if (!nodes?.length || clickedLabelIndex >= nodes.length) return { left: 0 };
    const node = nodes[clickedLabelIndex];
    const baseLeft = node?.offsetLeft ?? 0;

    const container = containerRef.current;
    if (!container) return { left: baseLeft };

    const containerRect = container.getBoundingClientRect();
    const remInPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    const panelWidthPx = PANEL_WIDTH_REM * remInPx;
    const panelRightOnScreen = containerRect.left + baseLeft + panelWidthPx;

    if (panelRightOnScreen > window.innerWidth - VIEWPORT_PADDING_PX) {
      const adjustedLeft = window.innerWidth - VIEWPORT_PADDING_PX - panelWidthPx - containerRect.left;
      return { left: Math.max(0, adjustedLeft) };
    }

    return { left: baseLeft };
  };

  const {
    data: { data: { data: publishers = [] } = {} } = {},
  } = useFetchPublishers(buildParams(globalFilters), buildParams(globalFilters));

  const {
    data: { data: { data: jobSuggestions = [] } = {} } = {},
    isLoading: isJobSuggestionsLoading,
  } = useFetchJobsSuggestions(
    buildJobFilterPayload(globalFilters, currentFilter, optionsSearchText)
  );

  const closePanels = () => {
    setPanelMode(null);
    setClickedLabel(null);
    setCurrentFilter(null);
    setOptionsSearchText("");
  };

  const openCreateFilterPanel = () => {
    setClickedLabel(null);
    setCurrentFilter(null);
    setPanelMode("create");
    setOptionsSearchText("");
  };

  const openEditFilterPanel = (item, index) => {
    setClickedLabel(item);
    setClickedLabelIndex(index);
    setCurrentFilter(filterOptions.find((option) => option.name === item.key));
    setPanelMode("edit");
    setOptionsSearchText("");
  };

  const handleExtendedFilterSelection = (payload) => {
    const doesExist = !!selectedFilters.find((item) => item.key === payload.key);

    if (doesExist) {
      const index = selectedFilters.findIndex((item) => item.key === payload.key);
      const filterValue = [
        ...selectedFilters.slice(0, index),
        payload,
        ...selectedFilters.slice(index + 1),
      ];

      onChange(filterValue);
      Mixpanel.trackEvent("Filter Applied", {
        Filters: filterValue,
        "Screen name": getScreenName(),
      });
    } else {
      onChange([...selectedFilters, payload]);
      Mixpanel.trackEvent("Filter Applied", {
        Filters: [...selectedFilters, payload],
        "Screen name": getScreenName(),
      });
    }

    closePanels();
  };

  const handleMultiselectSelection = (selections) => {
    const filterName = currentFilter.name;
    const entry = {
      key: filterName,
      matcher: "is",
      value: selections.map((item) => item.value).join(STRING_SEPARATOR),
    };
    const existing = selectedFilters.find((item) => item.key === filterName);

    if (!!existing) {
      const index = selectedFilters.findIndex((item) => item.key === filterName);
      const filterValue = [
        ...selectedFilters.slice(0, index),
        entry,
        ...selectedFilters.slice(index + 1),
      ];
      onChange(filterValue);
    } else {
      onChange([...selectedFilters, entry]);
    }

    closePanels();
  };

  const handleRemoveFilter = (filter) => {
    const filterValue = selectedFilters.filter((item) => item.key !== filter.key);
    onChange(filterValue);
  };

  const handleLabelClick = (item, index) => {
    openEditFilterPanel(item, index);
  };

  const filtersToDisplay = useMemo(() => {
    const others = selectedFilters.filter(
      (item) => !MULTISELECT_FILTERS.find((i) => i.name === item.key)
    );

    if (!Object.entries(multiselectSelections)?.length) {
      return others;
    }

    const entries = Object.entries(multiselectSelections).map(([key, itemValue]) => ({
      key,
      matcher: "is",
      value: itemValue.map((item) => item.name).join(STRING_SEPARATOR),
    }));

    return [...others, ...entries];
  }, [selectedFilters, multiselectSelections]);

  useEffect(() => {
    const fetchSuggestions = async (search) => {
      if (!currentFilter) {
        setSuggestions([]);
        return;
      }

      if (isJobFilter(currentFilter)) {
        return;
      }

      try {
        const suggestionsFromApi = await getSuggestions({
          globalFilters,
          currentFilter,
          search,
          hierarchyData: hierarchy,
          publishers,
          product: currentProduct,
        });
        setSuggestions(suggestionsFromApi);
      } catch (error) {
        console.log(error);
      }
    };

    if (currentFilter) {
      const nextSearchText = optionsSearchText || "";

      if (!fetchSuggestionsFromParent) {
        fetchSuggestions(nextSearchText);
      } else {
        onExternalSearchChange?.({ filter: currentFilter, searchText: nextSearchText });
      }
    } else {
      setSuggestions([]);
    }
  }, [
    optionsSearchText,
    JSON.stringify(hierarchy),
    JSON.stringify(globalFilters),
    currentFilter,
    currentProduct,
    fetchSuggestionsFromParent,
    onExternalSearchChange,
  ]);

  useEffect(() => {
    if (!!fetchSuggestionsFromParent && !!suggestionsFromParent?.length) {
      setSuggestions(suggestionsFromParent);
      setOptionsSearchText("");
    }
  }, [fetchSuggestionsFromParent, suggestionsFromParent]);

  const shouldShowCreateFilterPanel = panelMode === "create";
  const shouldShowEditAutoCompleteSearch = panelMode === "edit" && !!clickedLabel;

  if (!filters?.length) return null;
  return (
    <AdvancedFilterContainer className={className}>
      <Icon name="filter" alt="filter" className="FilterIcon" height="24" width="16" />
      <FilterContainerWithPanel ref={containerRef}>
        {filtersToDisplay?.map((item, index) => (
          <FilterLabel
            key={item.key}
            label={`${item.key} ${item.matcher}`}
            text={item.value}
            disabled={disabled}
            onClick={() => handleLabelClick(item, index)}
            onRemove={() => handleRemoveFilter(item)}
          />
        ))}

        {selectedFilters.length !== filterOptions.length && (
          <MoreFilter
            active={shouldShowCreateFilterPanel || shouldShowEditAutoCompleteSearch}
            disabled={disabled}
            onClick={() => {
              if (!disabled) {
                setClickedLabelIndex(filtersToDisplay?.length ?? 0);
                openCreateFilterPanel();
                Mixpanel.trackEvent(
                  `${filtersToDisplay?.length >= 1 ? "More" : "Add"} Filters Clicked`,
                  { "Screen name": getScreenName() }
                );
              }
            }}
          >
            + {filtersToDisplay?.length >= 1 ? "More" : "Add"} filters
          </MoreFilter>
        )}

        {shouldShowCreateFilterPanel && (
          <FilterPanel
            isOpen={shouldShowCreateFilterPanel}
            style={{ left: `${getPanelPosition().left}px` }}
            onClose={closePanels}
            filterOptions={availableFilterOptions}
            multiselectFiltersConfig={MULTISELECT_FILTERS}
            isJobFilter={isJobFilter}
            suggestions={suggestions}
            jobSuggestions={jobSuggestions}
            isJobSuggestionsLoading={isJobSuggestionsLoading}
            onOptionsSearchChange={setOptionsSearchText}
            onFilterSelect={setCurrentFilter}
            onApply={handleExtendedFilterSelection}
            onApplyMultiselect={handleMultiselectSelection}
            disabled={disabled}
          />
        )}

        {shouldShowEditAutoCompleteSearch &&
          (MULTISELECT_FILTERS.find((item) => item.name === currentFilter?.name) ? (
            <MultiSelect
              title={currentFilter?.name}
              options={MULTISELECT_FILTERS.find((item) => item.name === currentFilter?.name).options}
              selected={multiselectSelections[currentFilter?.name] ?? []}
              onSubmit={handleMultiselectSelection}
              onClose={closePanels}
              className="Multiselect"
              style={{ left: `${getPanelPosition().left}px` }}
              data-filter-panel
            />
          ) : (
            <AutocompleteSearch
              suggestions={removeDuplicateOptions(
                (isJobFilter(currentFilter) && !fetchSuggestionsFromParent)
                  ? jobSuggestions
                  : suggestions
              )}
              title={currentFilter?.name}
              filters={EXTENDED_FILTERS}
              selected={clickedLabel}
              suggestionsEnabled={currentFilter?.suggestionsEnabled}
              isLoading={isJobSuggestionsLoading}
              onClose={closePanels}
              onSubmit={handleExtendedFilterSelection}
              onTextChange={setOptionsSearchText}
              onSelect={() => {}}
              style={{ left: `${getPanelPosition().left}px` }}
              data-filter-panel
            />
          ))}
      </FilterContainerWithPanel>
    </AdvancedFilterContainer>
  );
};

export default AdvancedFiltersNew;
