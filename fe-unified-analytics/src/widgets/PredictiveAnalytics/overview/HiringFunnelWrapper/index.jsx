import React, { useMemo, useState, useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { buildWorkforcePlanningUrl } from "../../../../pages/PredictiveAnalytics/pages/Overview/redirectHelpers";

import Dropdown from "../../../../components/common/Dropdown";
import DropdownWithSearch from "../../../../components/common/DropdownWithSearch";
import Checkbox from "../../../../components/common/Checkbox";
import Chart from "../../../../components/common/Chart";
import Icon from "../../../../components/common/Icon";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";
import { constructStats, constructChart } from "../../detailedInsights/OrderFunnelAnalysis/helpers";

import {
  WrapperContainer,
  HeaderSection,
  HeaderLeft,
  HeaderTitle,
  HeaderRight,
  WorkforcePlannerLink,
  Subtitle,
  Body,
  StatsContainer,
  Stats,
  StatTitle,
  ValueContainer,
  Value,
  DropContainer,
  Drop,
  ChartContainer,
  LegendRow,
  LegendItem,
  LegendSwatch,
  CUSTOM_OPTIONS_CONTAINER_STYLE,
} from "./styles";

// Base options for recruiter view
const RECRUITER_GROUP_BY_OPTIONS = [
  { id: "client", value: "Client" },
  { id: "costCenter", value: "Cost Center" },
  { id: "jobCategory", value: "Order Category" },
  { id: "jobType", value: "Order Type" },
  { id: "region", value: "Region" },
  { id: "branch", value: "Branch" },
  { id: "orderPurpose", value: "Order Purpose" },
];

// Options for manager view (Recruiter first)
const MANAGER_GROUP_BY_OPTIONS = [
  { id: "recruiter", value: "Recruiter" },
  { id: "costCenter", value: "Cost Center" },
  { id: "jobCategory", value: "Order Category" },
  { id: "jobType", value: "Order Type" },
  { id: "region", value: "Region" },
  { id: "branch", value: "Branch" },
  { id: "orderPurpose", value: "Order Purpose" },
];

// Static options for the Order Purpose groupBy — not driven by suggestions.
const ORDER_PURPOSE_STATIC_OPTIONS = [
  { id: "all_orderPurpose", value: "All Orders", isAllOption: true },
  { id: "orderPurpose_sourcing", value: "Sourcing" },
  { id: "orderPurpose_hiring", value: "Hiring" },
];

// Use the same chart construction as analytics - no modifications needed
// The chart will show labels on left, bars in middle, and stats on right

const HiringFunnelWrapper = ({
  data,
  config,
  filters,
  widgetId,
  onFilterChange,
  suggestions,
  recruiters = [],
}) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const handleWorkforcePlannerClick = () => {
    navigate(buildWorkforcePlanningUrl({ baseSearchParams: searchParams }));
  };
  // State for Show Backfill checkbox
  const [showBackfill, setShowBackfill] = useState(true);

  // Determine if manager view
  const isManagerView = useMemo(() => {
    const id = widgetId || "";
    return id.includes("manager") || filters?.managerId !== undefined;
  }, [filters, widgetId]);

  const groupByOptions = useMemo(() => {
    return isManagerView ? MANAGER_GROUP_BY_OPTIONS : RECRUITER_GROUP_BY_OPTIONS;
  }, [isManagerView]);
  // Initialize groupBy from filters prop if available (e.g., hiringFunnelGroupBy), otherwise use default
  const [groupBy, setGroupBy] = useState(() => {
    const options = isManagerView ? MANAGER_GROUP_BY_OPTIONS : RECRUITER_GROUP_BY_OPTIONS;
    // Check if there's a groupBy in filters prop
    if (filters?.groupBy) {
      const optionFromProps = options.find((opt) => opt.id === filters.groupBy);
      if (optionFromProps) {
        return optionFromProps;
      }
    }
    return options[0];
  });

  // Update groupBy when view type changes, but preserve selection if valid
  useEffect(() => {
    const options = isManagerView ? MANAGER_GROUP_BY_OPTIONS : RECRUITER_GROUP_BY_OPTIONS;
    const currentOption = options.find((opt) => opt.id === groupBy?.id);
    if (!currentOption) {
      // Current selection is invalid, check if there's one in filters prop
      if (filters?.groupBy) {
        const optionFromProps = options.find((opt) => opt.id === filters.groupBy);
        if (optionFromProps) {
          setGroupBy(optionFromProps);
          return;
        }
      }
      setGroupBy(options[0]);
    }
  }, [isManagerView, filters?.groupBy]);

  const [secondFilter, setSecondFilter] = useState(null);

  // Use ref to track the last groupBy.id to prevent unnecessary resets
  const lastGroupByIdRef = useRef(groupBy?.id);
  // Use ref to track the last filter value from props to avoid unnecessary updates
  const lastFilterValueRef = useRef(null);

  // Map groupBy to filter keys for API payload
  const filterKeyMap = {
    // Funnel-scoped key (NOT the shared `recruiterId`): selecting a recruiter in the
    // funnel's secondary dropdown must only refetch the hiring-funnel widget, not the
    // shared Orders Overview / Time & Probability widgets which also read `recruiterId`.
    recruiter: "hiringFunnelRecruiterId",
    client: "client",
    costCenter: "costCenter",
    jobCategory: "jobCategory",
    jobType: "jobType",
    region: "region",
    branch: "branch", // Using branch as the key
    orderPurpose: "orderPurpose",
  };

  // Get "All [option]" label
  const getAllOptionLabel = (groupByValue) => {
    // Handle pluralization correctly
    const labelMap = {
      Client: "All clients",
      "Cost Center": "All cost centers",
      "Order Category": "All order categories",
      "Order Type": "All order types",
      Region: "All regions",
      Branch: "All branches",
      Recruiter: "All recruiters",
      "Order Purpose": "All Orders",
    };
    return labelMap[groupByValue] || `All ${groupByValue.toLowerCase()}s`;
  };

  // Extract second dropdown options from suggestions (all available values, not just from hiring funnel data)
  const secondDropdownOptions = useMemo(() => {
    if (!groupBy?.id) return [];

    // Order Purpose is static — not from suggestions.
    if (groupBy.id === "orderPurpose") return ORDER_PURPOSE_STATIC_OPTIONS;

    if (!suggestions) return [];

    // Map groupBy keys to suggestions keys
    const suggestionsKeyMap = {
      recruiter: "Recruiter Values",
      client: "Client Values",
      costCenter: "Cost Center Values",
      jobCategory: "Job Category Values",
      jobType: "Job Type Values",
      region: "Region Values",
      branch: "Branch Values",
    };

    const suggestionsKey = suggestionsKeyMap[groupBy.id];

    // Build the raw value list from the filter-value catalog. For the recruiter
    // groupBy the catalog ships recruiter EMAILS — we keep the email as the option
    // VALUE (sent to the API + used for matching) but DISPLAY the recruiter name by
    // mapping email→name from the persona-provided `recruiters` list. Falls back to
    // the recruiters list itself when the manager-scoped catalog omits the values.
    let rawValues = [];
    if (suggestionsKey && suggestions[suggestionsKey]) {
      rawValues = JSON.parse(suggestions[suggestionsKey]);
    } else if (groupBy.id === "recruiter" && recruiters?.length) {
      rawValues = recruiters.map((r) => r?.email).filter(Boolean);
    }

    if (!rawValues.length) return [];

    // email → name lookup for the recruiter groupBy (case-insensitive on email).
    const recruiterNameByEmail =
      groupBy.id === "recruiter"
        ? (recruiters || []).reduce((acc, r) => {
            if (r?.email) acc[String(r.email).toLowerCase()] = r.name || r.email;
            return acc;
          }, {})
        : {};

    // Each option keeps `value` (the catalog value — recruiter email for recruiter)
    // for send/match, plus a `label` used purely for display (recruiter name, else
    // the value itself for non-recruiter dimensions).
    const options = [...new Set(rawValues)]
      .filter(Boolean) // Remove null/undefined/empty
      .sort()
      .map((value, index) => ({
        id: `${groupBy.id}_${index}_${value}`,
        value,
        label:
          groupBy.id === "recruiter"
            ? recruiterNameByEmail[String(value).toLowerCase()] || value
            : value,
      }));
    // Add "All [option]" as the first option
    const allOption = {
      id: `all_${groupBy.id}`,
      value: getAllOptionLabel(groupBy.value),
      label: getAllOptionLabel(groupBy.value),
      isAllOption: true,
    };
    return [allOption, ...options];
  }, [suggestions, groupBy.id, groupBy.value, recruiters]);

  // Helper function to find matching option - client uses id, others use value
  const findMatchingOption = (options, filterKey, filterValue) => {
    if (!options?.length || !filterValue) return null;

    if (filterKey === "client") {
      // For client filter, we store id so match against id
      return options.find((opt) => opt.id === filterValue);
    } else if (filterKey === "orderPurpose") {
      // BE values are lowercase ("hiring"/"sourcing"); options are title-case.
      const lc = String(filterValue).toLowerCase();
      return options.find((opt) => String(opt.value).toLowerCase() === lc);
    } else {
      // For other filters, we store value so match against value
      return options.find((opt) => opt.value === filterValue);
    }
  };

  // Helper to get the current filter display value for comparison
  const getCurrentOptionMatchValue = (option, filterKey) => {
    if (filterKey === "client") {
      return option?.id;
    }
    return option?.value;
  };

  // Sync secondFilter with filters prop from parent (when filter value changes externally)
  // This ensures filter state persists even when data is empty
  useEffect(() => {
    if (!groupBy?.id || !secondDropdownOptions?.length) return;

    const filterKey = filterKeyMap[groupBy.id];
    if (!filterKey) return;

    const currentFilterValue = filters?.[filterKey];

    // Only update if the filter value from props has actually changed
    if (currentFilterValue !== lastFilterValueRef.current) {
      lastFilterValueRef.current = currentFilterValue;

      if (currentFilterValue === null || currentFilterValue === undefined) {
        // Filter is cleared, set to "All" option
        const allOption =
          secondDropdownOptions.find((opt) => opt.isAllOption) || secondDropdownOptions[0];
        setSecondFilter(allOption);
      } else {
        // Filter has a value, find and set the matching option
        const matchingOption = findMatchingOption(
          secondDropdownOptions,
          filterKey,
          currentFilterValue
        );
        if (matchingOption) {
          setSecondFilter(matchingOption);
        }
      }
    } else if (currentFilterValue && secondDropdownOptions?.length > 0) {
      // Filter value hasn't changed, but options might have loaded - try to find matching option
      // This handles the case when suggestions load after a filter was set
      const currentOptionMatchValue = getCurrentOptionMatchValue(secondFilter, filterKey);
      if (currentOptionMatchValue !== currentFilterValue) {
        const matchingOption = findMatchingOption(
          secondDropdownOptions,
          filterKey,
          currentFilterValue
        );
        if (matchingOption) {
          setSecondFilter(matchingOption);
        }
      }
    }
  }, [filters, groupBy.id, secondDropdownOptions]);

  // Initialize second filter only when groupBy.id changes (not on every render)
  useEffect(() => {
    // Only reset when groupBy.id actually changes
    if (lastGroupByIdRef.current !== groupBy?.id) {
      lastGroupByIdRef.current = groupBy?.id;
      lastFilterValueRef.current = null; // Reset filter value ref when groupBy changes

      if (secondDropdownOptions?.length > 0) {
        // Check if there's a filter value in props for the new groupBy
        const filterKey = filterKeyMap[groupBy.id];
        const filterValueFromProps = filterKey ? filters?.[filterKey] : null;

        if (filterValueFromProps) {
          // Initialize from props if available - use helper for consistent matching
          const matchingOption = findMatchingOption(
            secondDropdownOptions,
            filterKey,
            filterValueFromProps
          );
          if (matchingOption) {
            setSecondFilter(matchingOption);
            lastFilterValueRef.current = filterValueFromProps;
            return; // Don't clear the filter, it's already set
          }
        }

        // No filter in props, select "All [option]" (first option) when groupBy changes
        const allOption =
          secondDropdownOptions.find((opt) => opt.isAllOption) || secondDropdownOptions[0];
        setSecondFilter(allOption);

        // Clear the filter when "All" is selected - this triggers API call
        if (filterKey && onFilterChange) {
          onFilterChange({ field: filterKey, value: null });
        }
      } else {
        setSecondFilter(null);
      }
    } else if (secondDropdownOptions?.length > 0 && !secondFilter) {
      // Initialize if options are available but filter is not set (first render)
      // Check if there's a filter value in props first
      const filterKey = filterKeyMap[groupBy.id];
      const filterValueFromProps = filterKey ? filters?.[filterKey] : null;

      if (filterValueFromProps) {
        // Use helper for consistent matching
        const matchingOption = findMatchingOption(
          secondDropdownOptions,
          filterKey,
          filterValueFromProps
        );
        if (matchingOption) {
          setSecondFilter(matchingOption);
          lastFilterValueRef.current = filterValueFromProps;
          return;
        }
      }

      // No filter in props, default to "All"
      const allOption =
        secondDropdownOptions.find((opt) => opt.isAllOption) || secondDropdownOptions[0];
      setSecondFilter(allOption);
    }
  }, [groupBy.id]); // Removed secondDropdownOptions from dependencies to prevent unnecessary resets

  // Transform data: filter and sort based on API response structure
  // Keep "Withdrawn" in data for withdrawals calculation, chart helpers will filter it out
  const transformedData = useMemo(() => {
    if (!data?.length) return [];

    return data
      .filter((item) => {
        const sortBy = item["Sort By"];
        return sortBy !== null && sortBy !== undefined;
      })
      .sort((a, b) => {
        // Put "Withdrawn" at the end, then sort by Sort By
        const aStage = a["Funnel Stage"];
        const bStage = b["Funnel Stage"];
        if (aStage === "Withdrawn") return 1;
        if (bStage === "Withdrawn") return -1;
        return (a["Sort By"] || 0) - (b["Sort By"] || 0);
      });
  }, [data]);

  // Note: showBackfill is now handled directly in the chart helpers
  // The config is passed as-is and the helpers use both statKey and backfillStatKey

  // Handle groupBy change
  const handleGroupByChange = (option) => {
    const previousGroupBy = groupBy;
    setGroupBy(option);

    // Persist groupBy selection in filters
    if (onFilterChange) {
      onFilterChange({ field: "hiringFunnelGroupBy", value: option.id });
    }

    // Clear the previous filter key when groupBy changes
    if (previousGroupBy?.id && onFilterChange) {
      const previousFilterKey = filterKeyMap[previousGroupBy.id];
      if (previousFilterKey) {
        onFilterChange({ field: previousFilterKey, value: null });
      }
    }

    // Reset second filter when groupBy changes
    setSecondFilter(null);
  };

  // Handle second filter change
  const handleSecondFilterChange = (option) => {
    // Don't set if it's the "No options" placeholder
    if (option?.id === "no-options") return;

    setSecondFilter(option);

    // Get the filter key for the current groupBy
    const filterKey = filterKeyMap[groupBy.id];

    if (!filterKey || !onFilterChange) return;
    let newFilterValue = null;
    if (filterKey === "client") {
      newFilterValue = option?.isAllOption ? null : option?.id || null;
    } else if (filterKey === "orderPurpose") {
      // BE expects lowercase "hiring" / "sourcing"; "All Orders" clears the filter.
      newFilterValue = option?.isAllOption ? null : String(option?.value || "").toLowerCase();
    } else {
      newFilterValue = option?.isAllOption ? null : option?.value || null;
    }
    // Update the ref to track the new filter value
    lastFilterValueRef.current = newFilterValue;

    // If "All [option]" is selected, clear the filter (set to null)
    if (option?.isAllOption) {
      onFilterChange({ field: filterKey, value: null });
    } else {
      // Otherwise, set the selected value

      onFilterChange({ field: filterKey, value: newFilterValue || null });
    }
  };

  // ==== Adapt config + transformed data for the horizontal areaspline funnel ==========
  // Manager/Recruiter funnel APIs use different keys than detailedInsights' OrderFunnelAnalysis,
  // so we map them here so the horizontal chart helpers can consume our data shape.
  const horizontalFunnelConfig = useMemo(
    () => ({
      labelKey: config?.titleKey || "Funnel Stage",
      valueKey: config?.statKey || "Original Values",
      dropKey: config?.dropKey || "Original Drop From Prev State",
      // Only enable the second series ("Total Values") when "Show missed events" is on.
      totalValueKey: showBackfill ? config?.backfillStatKey || "Total Values" : null,
    }),
    [config, showBackfill]
  );

  const sortedFunnelData = useMemo(() => {
    if (!transformedData?.length) return [];
    return [...transformedData]
      .filter((row) => row["Funnel Stage"] !== "Withdrawn")
      .sort((a, b) => (a["Sort By"] ?? 0) - (b["Sort By"] ?? 0));
  }, [transformedData]);

  const stats = useMemo(
    () =>
      sortedFunnelData?.length && horizontalFunnelConfig
        ? constructStats({ data: sortedFunnelData, config: horizontalFunnelConfig })
        : [],
    [sortedFunnelData, horizontalFunnelConfig]
  );

  const [chartWidth, setChartWidth] = useState(0);
  const chartOptions = useMemo(
    () =>
      sortedFunnelData?.length && horizontalFunnelConfig
        ? constructChart({
            data: sortedFunnelData,
            config: horizontalFunnelConfig,
            onLoad: setChartWidth,
            showMissedEvents: showBackfill,
          })
        : null,
    [sortedFunnelData, horizontalFunnelConfig, showBackfill]
  );

  const statWidth = stats?.length ? chartWidth / stats.length : 0;
  const isFunnelEmpty = !sortedFunnelData?.length || !chartOptions;

  return (
    <WrapperContainer>
      <HeaderSection>
        <HeaderLeft>
          {/* "Hiring funnel for" text first */}
          <HeaderTitle>Hiring funnel for</HeaderTitle>
          {/* GroupBy dropdown */}
          <Dropdown
            idKey="id"
            valueKey="value"
            options={groupByOptions}
            selected={groupBy}
            onChange={handleGroupByChange}
            dropdownButtonStyle={{
              paddingLeft: "16px",
              paddingRight: "16px",
              paddingTop: "8px",
              paddingBottom: "8px",
              background: "white",
              borderRadius: "4px",
              outline: "1px #E2E8F0 solid",
              outlineOffset: "-1px",
              fontSize: "14px",
              fontWeight: "500",
              color: "#718096",
            }}
            customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
          />
          {/* Second dropdown - always show. valueKey="label" so it DISPLAYS + searches
              by the recruiter name (mapped from email); each option still carries
              `value` (the email) which handleSecondFilterChange sends to the API. */}
          <DropdownWithSearch
            idKey="id"
            valueKey="label"
            options={
              secondDropdownOptions?.length > 0
                ? secondDropdownOptions
                : [{ id: "no-options", value: "No options", label: "No options" }]
            }
            selected={
              secondFilter ||
              (secondDropdownOptions?.length === 0
                ? { id: "no-options", value: "No options", label: "No options" }
                : null)
            }
            onChange={handleSecondFilterChange}
            placeholder="Select..."
            hideSearchIcon={true}
            fixedSearchBox={true}
            dropdownButtonStyle={{
              paddingLeft: "16px",
              paddingRight: "16px",
              paddingTop: "8px",
              paddingBottom: "8px",
              background: "white",
              borderRadius: "4px",
              outline: "1px #E2E8F0 solid",
              outlineOffset: "-1px",
              fontSize: "14px",
              fontWeight: "500",
              color: "#718096",
              maxWidth: "144px",
              "& .div": {
                maxWidth: "144px",
              },
            }}
            customOptionsContainerStyle={{
              ...CUSTOM_OPTIONS_CONTAINER_STYLE,
              maxHeight: "35vh",
            }}
          />
        </HeaderLeft>
        <HeaderRight>
          <Checkbox
            id="showBackfill"
            label="Show missed events"
            checked={showBackfill}
            name="showBackfill"
            onChange={(e) => setShowBackfill(e.target.checked)}
          />
          <WorkforcePlannerLink onClick={handleWorkforcePlannerClick}>
            Workforce planner <ArrowRight size={14} strokeWidth={2} />
          </WorkforcePlannerLink>
        </HeaderRight>
      </HeaderSection>

      <Subtitle>
        The funnel shows the cumulative performance at each stage for the full lifecycle of your
        orders.
      </Subtitle>

      <Body>
        {stats?.length > 0 && (
          <StatsContainer style={{ width: chartWidth ? `${chartWidth}px` : "100%" }}>
            {stats.map((stat) => (
              <Stats key={stat.title} style={{ width: statWidth ? `${statWidth}px` : undefined }}>
                <StatTitle title={stat.title}>{stat.title}</StatTitle>
                <ValueContainer>
                  <Value>{stat.value}</Value>
                  {stat.drop != null && (
                    <DropContainer>
                      <Icon name="redDown" />
                      <Drop>{stat.drop}</Drop>
                    </DropContainer>
                  )}
                </ValueContainer>
              </Stats>
            ))}
          </StatsContainer>
        )}

        {chartOptions && (
          <ChartContainer>
            <Chart options={chartOptions} />
          </ChartContainer>
        )}

        {isFunnelEmpty && <EmptyStateWithSVG />}
      </Body>

      {!isFunnelEmpty && (
        <LegendRow>
          <LegendItem>
            <LegendSwatch $color="#525DC2" />
            Original
          </LegendItem>
          {showBackfill && (
            <LegendItem>
              <LegendSwatch $color="#D9D9D9" />
              Missed events
            </LegendItem>
          )}
        </LegendRow>
      )}
    </WrapperContainer>
  );
};

export default HiringFunnelWrapper;
