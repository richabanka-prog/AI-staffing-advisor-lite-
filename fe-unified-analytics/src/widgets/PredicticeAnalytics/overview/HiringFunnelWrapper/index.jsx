import React, { useMemo, useState, useEffect, useRef } from "react";
import Dropdown from "../../../../components/common/Dropdown";
import DropdownWithSearch from "../../../../components/common/DropdownWithSearch";
import HiringFunnelWidget from "../../analytics/HiringFunnel";
import {
  WrapperContainer,
  HeaderSection,
  HeaderLeft,
  HeaderTitle,
  CUSTOM_OPTIONS_CONTAINER_STYLE,
} from "./styles";
import Checkbox from "../../../../components/common/Checkbox";

// Base options for recruiter view
const RECRUITER_GROUP_BY_OPTIONS = [
  { id: "client", value: "Client" },
  { id: "costCenter", value: "Cost Center" },
  { id: "jobCategory", value: "Job Category" },
  { id: "jobType", value: "Job Type" },
  { id: "region", value: "Region" },
  { id: "branch", value: "Branch" },
];

// Options for manager view (Recruiter first)
const MANAGER_GROUP_BY_OPTIONS = [
  { id: "recruiter", value: "Recruiter" },
  { id: "costCenter", value: "Cost Center" },
  { id: "jobCategory", value: "Job Category" },
  { id: "jobType", value: "Job Type" },
  { id: "region", value: "Region" },
  { id: "branch", value: "Branch" },
];

// Use the same chart construction as analytics - no modifications needed
// The chart will show labels on left, bars in middle, and stats on right

const HiringFunnelWrapper = ({ data, config, filters, widgetId, onFilterChange, suggestions }) => {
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
      const optionFromProps = options.find(opt => opt.id === filters.groupBy);
      if (optionFromProps) {
        return optionFromProps;
      }
    }
    return options[0];
  });
  
  // Update groupBy when view type changes, but preserve selection if valid
  useEffect(() => {
    const options = isManagerView ? MANAGER_GROUP_BY_OPTIONS : RECRUITER_GROUP_BY_OPTIONS;
    const currentOption = options.find(opt => opt.id === groupBy?.id);
    if (!currentOption) {
      // Current selection is invalid, check if there's one in filters prop
      if (filters?.groupBy) {
        const optionFromProps = options.find(opt => opt.id === filters.groupBy);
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
    recruiter: "recruiterId",
    client: "client",
    costCenter: "costCenter",
    jobCategory: "jobCategory",
    jobType: "jobType",
    region: "region",
    branch: "branch", // Using branch as the key
  };

  // Get "All [option]" label
  const getAllOptionLabel = (groupByValue) => {
    // Handle pluralization correctly
    const labelMap = {
      "Client": "All clients",
      "Cost Center": "All cost centers",
      "Job Category": "All job categories",
      "Job Type": "All job types",
      "Region": "All regions",
      "Branch": "All branches",
      "Recruiter": "All recruiters",
    };
    return labelMap[groupByValue] || `All ${groupByValue.toLowerCase()}s`;
  };

  // Extract second dropdown options from suggestions (all available values, not just from hiring funnel data)
  const secondDropdownOptions = useMemo(() => {
    if (!suggestions || !groupBy?.id) return [];
    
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
    if (!suggestionsKey || !suggestions[suggestionsKey]) return [];
    // Get all options from suggestions (all available values, not just from hiring funnel data)
    const options = [...new Set(JSON.parse(suggestions[suggestionsKey]))]
      .filter(Boolean) // Remove null/undefined/empty
      .sort()
      .map((value, index) => ({
        id: `${groupBy.id}_${index}_${value}`,
        value: value,
      }));
    // Add "All [option]" as the first option
    const allOption = {
      id: `all_${groupBy.id}`,
      value: getAllOptionLabel(groupBy.value),
      isAllOption: true,
    };
    return [allOption, ...options];
  }, [suggestions, groupBy.id, groupBy.value]);
  
  // Helper function to find matching option - client uses id, others use value
  const findMatchingOption = (options, filterKey, filterValue) => {
    if (!options?.length || !filterValue) return null;
    
    if (filterKey === "client") {
      // For client filter, we store id so match against id
      return options.find(opt => opt.id === filterValue);
    } else {
      // For other filters, we store value so match against value
      return options.find(opt => opt.value === filterValue);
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
        const allOption = secondDropdownOptions.find(opt => opt.isAllOption) || secondDropdownOptions[0];
        setSecondFilter(allOption);
      } else {
        // Filter has a value, find and set the matching option
        const matchingOption = findMatchingOption(secondDropdownOptions, filterKey, currentFilterValue);
        if (matchingOption) {
          setSecondFilter(matchingOption);
        }
      }
    } else if (currentFilterValue && secondDropdownOptions?.length > 0) {
      // Filter value hasn't changed, but options might have loaded - try to find matching option
      // This handles the case when suggestions load after a filter was set
      const currentOptionMatchValue = getCurrentOptionMatchValue(secondFilter, filterKey);
      if (currentOptionMatchValue !== currentFilterValue) {
        const matchingOption = findMatchingOption(secondDropdownOptions, filterKey, currentFilterValue);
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
          const matchingOption = findMatchingOption(secondDropdownOptions, filterKey, filterValueFromProps);
          if (matchingOption) {
            setSecondFilter(matchingOption);
            lastFilterValueRef.current = filterValueFromProps;
            return; // Don't clear the filter, it's already set
          }
        }
        
        // No filter in props, select "All [option]" (first option) when groupBy changes
        const allOption = secondDropdownOptions.find(opt => opt.isAllOption) || secondDropdownOptions[0];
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
        const matchingOption = findMatchingOption(secondDropdownOptions, filterKey, filterValueFromProps);
        if (matchingOption) {
          setSecondFilter(matchingOption);
          lastFilterValueRef.current = filterValueFromProps;
          return;
        }
      }
      
      // No filter in props, default to "All"
      const allOption = secondDropdownOptions.find(opt => opt.isAllOption) || secondDropdownOptions[0];
      setSecondFilter(allOption);
    }
  }, [groupBy.id]); // Removed secondDropdownOptions from dependencies to prevent unnecessary resets
  
  // Transform data: filter and sort based on API response structure
  // Keep "Withdrawn" in data for withdrawals calculation, chart helpers will filter it out
  const transformedData = useMemo(() => {
    if (!data?.length) return [];
    
    return data
      .filter(item => {
        const sortBy = item["Sort By"];
        // Include only valid stages (Sort By >= 0, not null)
        // Keep "Withdrawn" for withdrawals calculation, chart helpers will filter it out
        return sortBy !== null && sortBy >= 0;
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
  
  // Transform config based on showBackfill checkbox
  // When showBackfill is true, use Total Values (backfillStatKey)
  // When showBackfill is false, use Original Values (statKey)
  const transformedConfig = useMemo(() => {
    if (!config) return null;
    
    if (showBackfill) {
      return {
        ...config,
        statKey: config.backfillStatKey || config.statKey,
        dropKey: config.backfillDropKey || config.dropKey,
      };
    }
    
    return config;
  }, [config, showBackfill]);
  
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
    if(filterKey === "client"){
       newFilterValue = option?.isAllOption ? null : (option?.id || null);

    }
    else{
       newFilterValue = option?.isAllOption ? null : (option?.value || null);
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
          {/* Second dropdown - always show */}
          <DropdownWithSearch
            idKey="id"
            valueKey="value"
            options={secondDropdownOptions?.length > 0 ? secondDropdownOptions : [{ id: "no-options", value: "No options" }]}
            selected={secondFilter || (secondDropdownOptions?.length === 0 ? { id: "no-options", value: "No options" } : null)}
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
              "& .div":{
                maxWidth: "144px",
              }
            }}
            customOptionsContainerStyle={{
              ...CUSTOM_OPTIONS_CONTAINER_STYLE,
              maxHeight: "35vh",
            }}
          />
        </HeaderLeft>
        <div>
          <Checkbox
            id="showBackfill"
            label="Show backfill"
            checked={showBackfill}
            name="showBackfill"
            onChange={(e) => setShowBackfill(e.target.checked)}
          />
        </div>
      </HeaderSection>
      <HiringFunnelWidget
        data={transformedData}
        config={transformedConfig}
        filters={filters}
        onFilterChange={onFilterChange}
        hideDrops={true}
        hideHeader={true}
      />
    </WrapperContainer>
  );
};

export default HiringFunnelWrapper;
