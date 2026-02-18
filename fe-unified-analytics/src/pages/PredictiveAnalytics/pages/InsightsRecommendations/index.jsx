import React, {
  useState,
  useMemo,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { useShallow } from "zustand/react/shallow";
import { useSearchParams } from "react-router-dom";

import {
  Container,
  Header,
  TabsRow,
  Tab,
  CardList,
  FiltersContainer,
  EmptyContainer,
  Body,
  TopHeader,
  FocusAreasContainer,
  FocusAreasLeft,
  FocusAreasLabel,
  FocusAreasChipsWrapper,
  FocusAreasChipsContainer,
  FocusAreaChip,
  ScrollButton,
  SwitchesContainer,
  PaginationContainer,
  PaginationInfo,
  PaginationControls,
  PaginationButton,
  ItemsPerPage,
} from "./styles";
import InsightsCard from "./InsightsCard";

import Icon from "../../../../components/common/Icon";
// import Switch from "../../../../components/common/Switch";
import { Box, Switch, Typography } from "@mui/material";
import Dropdown from "../../../../components/common/Dropdown";
import AdvancedFilters from "../../components/AdvancedFilters";
import Loader from "../../../../components/common/Loader";

import {
  buildInsightsPayload,
  getAdvancedFilterOptions,
  filterInsights,
  buildSuggestionsPayload,
  insightHasImmediateAction,
} from "./helpers";
import { INSIGHT_TAG_MAP, PRIORITY_COLOR_MAP } from "../../constants";
import { useGlobalFiltersStore } from "../../../../stores/global";
import {
  useFetchInsightsAndRecommendations,
  useFetchPredictiveAnalyticsSuggestions,
} from "../../../../api/predictiveAnalytics";
import Mixpanel from "../../../../services/MixPanel";
import EmptyStateWithSVG from "../../components/EmptyStateWithSVG";

const ICON_MAP = {
  Critical: "critical",
  "Conversion drop": "trend-down-yellow",
  "Quick wins": "check-circle",
  Proactive: "proactive",
};

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const VIEW_OPTIONS = [
  { key: "all", display: "All" },
  { key: "client", display: "Client" },
  { key: "costCenter", display: "Cost Center" },
];

const InsightsRecommendations = ({
  insight,
  onDetailedInsights,
  selectedView,
  onSelectedViewChange,
  onAdvancedFiltersChange,
  advancedFilters,
  selectedPersonaType,
  selectedPersona,
}) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    })),
  );
  console.log("insightsRecommendations", {
    insight,
    onDetailedInsights,
    selectedView,
    onSelectedViewChange,
    onAdvancedFiltersChange,
    advancedFilters,
    selectedPersonaType,
    selectedPersona,
  });
  const [selectedTab, setSelectedTab] = useState("All");
  const [sortOnPriority, setSortOnPriority] = useState(true);
  const [insightFromOverview, setInsightFromOverview] = useState(null);
  const [selectedFocusAreas, setSelectedFocusAreas] = useState([]);
  const [immediateActionsOnly, setImmediateActionsOnly] = useState(false);

  // Capture focus_area query param from the URL on first render,
  // before any effects can modify the URL search params.
  const initialFocusAreaRef = useRef(
    new URLSearchParams(window.location.search).get("focus_area"),
  );
  const hasAppliedFocusAreaParam = useRef(false);

  const initialTagRef = useRef(
    new URLSearchParams(window.location.search).get("tag"),
  );
  const hasAppliedTagParam = useRef(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const focusAreasRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Check scroll position and update button visibility
  const updateScrollButtons = useCallback(() => {
    if (focusAreasRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = focusAreasRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 1);
    }
  }, []);

  // Scroll focus areas container
  const handleScrollFocusAreas = (direction) => {
    if (focusAreasRef.current) {
      const scrollAmount = direction === "left" ? -150 : 150;
      focusAreasRef.current.scrollBy({
        left: scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const {
    data: { data: suggestions = [] } = {},
    isPending: isSuggestionsLoading
  } =
    useFetchPredictiveAnalyticsSuggestions(buildSuggestionsPayload({ filters: globalFilters }));

  // Build persona-specific payload
  const insightsPayload = useMemo(() => {
    return buildInsightsPayload({
      filters: globalFilters,
      personaType: selectedPersonaType,
      managerId:
        selectedPersonaType === "manager" ? selectedPersona?.id : undefined,
      recruiterId:
        selectedPersonaType === "recruiter" ? selectedPersona?.id : undefined,
    });
  }, [globalFilters, selectedPersonaType, selectedPersona]);

  const {
    data: { data: { data: insights = [] } = {} } = {},
    isLoading: isInsightsLoading,
  } = useFetchInsightsAndRecommendations(insightsPayload);

  console.log("insights", { insights, insightsPayload });

  const advancedFilterOptions = useMemo(() => {
    return getAdvancedFilterOptions(suggestions, insights, advancedFilters);
  }, [suggestions, insights, advancedFilters]);

  const filteredInsights = useMemo(() => {
    // For manager and recruiter views, skip cost_center/client filtering
    // Just apply sorting if needed
    if (selectedPersonaType === "manager" || selectedPersonaType === "recruiter") {
      let result = [...(insights || [])];
      if (sortOnPriority) {
        result = result.sort((a, b) => {
          const priorityOrder = { high: 1, medium: 2, low: 3 };
          return (priorityOrder[a.Priority] || 4) - (priorityOrder[b.Priority] || 4);
        });
      }
      return result;
    }

    // For TA Lead view, apply full filtering
    if (!selectedView || selectedView.key === "all") {
      // If "All" is selected, return all insights with sorting
      let result = [...(insights || [])];
      if (sortOnPriority) {
        result = result.sort((a, b) => {
          const priorityOrder = { high: 1, medium: 2, low: 3 };
          return (priorityOrder[a.Priority] || 4) - (priorityOrder[b.Priority] || 4);
        });
      }
      return result;
    }

    const filtered = filterInsights({
      insights,
      advancedFilters,
      selectedView,
      sortOnPriority,
    });
    return filtered;
  }, [insights, advancedFilters, selectedView, sortOnPriority, selectedPersonaType]);
  console.log("filteredInsights", { filteredInsights, insights, advancedFilters, selectedView, sortOnPriority });

  const tabs = useMemo(() => {
    if (!filteredInsights?.length) return [];
    const all = {
      label: "All",
      key: "All",
      count: filteredInsights.length,
    };
    const uniqueTags = [
      ...new Set(filteredInsights.map((insight) => insight.tag)),
    ];
    const mainTags = Object.entries(INSIGHT_TAG_MAP)
      .slice(0, 5)
      .reduce((acc, item) => {
        acc[item[0]] = item[1];
        return acc;
      }, {});
    const tags = Object.entries(mainTags)
      .filter((tag) => !!uniqueTags?.includes(tag[0]))
      .map((tag) => ({
        label: tag[1].label,
        key: tag[0],
        count: filteredInsights.filter((insight) => insight.tag === tag[0])
          .length,
      }));
    return [all, ...tags];
  }, [filteredInsights]);

  // Tab counts updated by focus area and immediate actions only (same logic as insightsByTab, per tab)
  const tabsWithFilteredCounts = useMemo(() => {
    if (!tabs?.length || !filteredInsights?.length) return tabs || [];
    return tabs.map((tab) => {
      let subset =
        tab.key === "All"
          ? filteredInsights
          : filteredInsights.filter((insight) => insight.tag === tab.key);
      if (selectedFocusAreas.length > 0) {
        subset = subset.filter((insight) => {
          let areas = insight.focus_areas;
          if (!areas) return false;
          if (!Array.isArray(areas)) {
            try {
              areas = JSON.parse(areas);
            } catch {
              return false;
            }
          }
          return areas.some((area) => selectedFocusAreas.includes(area));
        });
      }
      if (immediateActionsOnly) {
        subset = subset.filter(insightHasImmediateAction);
      }
      return { ...tab, count: subset.length };
    });
  }, [
    tabs,
    filteredInsights,
    selectedFocusAreas,
    immediateActionsOnly,
  ]);

  const insightsByTab = useMemo(() => {
    if (!filteredInsights?.length) return [];

    let result = filteredInsights;

    // Filter by selected tab
    if (selectedTab !== "All") {
      result = result.filter((insight) => insight.tag === selectedTab);
    }

    // Filter by selected focus areas (if any selected)
    if (selectedFocusAreas.length > 0) {
      result = result.filter((insight) => {
        let areas = insight.focus_areas;
        if (!areas) return false;
        if (!Array.isArray(areas)) {
          try { areas = JSON.parse(areas); } catch { return false; }
        }
        return areas.some((area) => selectedFocusAreas.includes(area));
      });
    }

    // Filter by immediate actions only
    if (immediateActionsOnly) {
      result = result.filter(insightHasImmediateAction);
    }

    return result;
  }, [filteredInsights, selectedTab, selectedFocusAreas, immediateActionsOnly]);

  // Whether at least one insight in current tab has an immediate (Tangible) action
  const hasImmediateActionsInTab = useMemo(
    () =>
      !!insightsByTab?.length &&
      insightsByTab.some(insightHasImmediateAction),
    [insightsByTab],
  );

  // Get unique focus areas from insights in the current tab (so only focus areas present in insightsByTab)
  const uniqueFocusAreas = useMemo(() => {
    const allFocusAreas = insightsByTab.flatMap((insight) => {
      if (Array.isArray(insight?.focus_areas)) {
        return insight.focus_areas;
      }
      try {
        return JSON.parse(insight?.focus_areas || "[]");
      } catch {
        return [];
      }
    });
    return [...new Set(allFocusAreas)];
  }, [insightsByTab]);

  // Apply focus_area query param when uniqueFocusAreas data becomes available
  useEffect(() => {
    if (hasAppliedFocusAreaParam.current) return;
    const focusAreaParam = initialFocusAreaRef.current;
    if (!focusAreaParam || uniqueFocusAreas.length === 0) return;

    const matchingArea = uniqueFocusAreas.find(
      (area) => area.toLowerCase() === focusAreaParam.toLowerCase(),
    );
    if (matchingArea) {
      setSelectedFocusAreas((prev) =>
        prev.includes(matchingArea) ? prev : [...prev, matchingArea],
      );
    }
    hasAppliedFocusAreaParam.current = true;
  }, [uniqueFocusAreas]);

  useEffect(() => {
    if (hasAppliedTagParam.current) return;
    const tagParam = initialTagRef.current;
    if (!tagParam || tabs.length === 0) return;

    const matchingTab = tabs.find(
      (tab) => tab.key.toLowerCase() === tagParam.toLowerCase(),
    );
    if (matchingTab) {
      setSelectedTab(matchingTab.key);
    }
    hasAppliedTagParam.current = true;
  }, [tabs]);

  // Update scroll buttons on mount and when focus areas change
  useEffect(() => {
    updateScrollButtons();
    const container = focusAreasRef.current;
    if (container) {
      container.addEventListener("scroll", updateScrollButtons);
      window.addEventListener("resize", updateScrollButtons);
      return () => {
        container.removeEventListener("scroll", updateScrollButtons);
        window.removeEventListener("resize", updateScrollButtons);
      };
    }
  }, [uniqueFocusAreas, updateScrollButtons]);

  // Handle focus area chip click
  const handleFocusAreaClick = (focusArea) => {
    setSelectedFocusAreas((prev) =>
      prev.includes(focusArea)
        ? prev.filter((area) => area !== focusArea)
        : [...prev, focusArea],
    );
  };

  // Pagination computed values
  const totalItems = insightsByTab?.length || 0;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginatedInsights = insightsByTab?.slice(startIndex, endIndex) || [];
  const paginatedInsightsWithKeys = useMemo(() => {
    const seenKeys = new Map();

    return paginatedInsights.map((item, index) => {
      const baseKey =
        item?.ID ||
        item?.id ||
        item?.insight_id ||
        item?.insightId ||
        [
          item?.Title,
          item?.Entity,
          item?.tag,
          item?.["Insight Date"],
        ]
          .filter(Boolean)
          .join("|") ||
        `insight-${startIndex + index}`;

      const duplicateCount = seenKeys.get(baseKey) || 0;
      seenKeys.set(baseKey, duplicateCount + 1);

      return {
        insight: item,
        key: duplicateCount === 0 ? baseKey : `${baseKey}-${duplicateCount}`,
      };
    });
  }, [paginatedInsights, startIndex]);

  // Reset to first page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [
    selectedTab,
    selectedFocusAreas,
    immediateActionsOnly,
    selectedPersonaType,
  ]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
    }
  };

  const handleItemsPerPageChange = (newItemsPerPage) => {
    setItemsPerPage(newItemsPerPage);
    setCurrentPage(1);
  };

  const handleViewSelection = (option) => {
    onSelectedViewChange(option);
    setInsightFromOverview(null);
  };

  const handleFilterChange = useCallback(
    (filters) => {
      const view = selectedView.key;
      let newView = view;

      if (view === "client" && filters.costCenter) {
        onSelectedViewChange({ key: "costCenter", display: "Cost center" });
        newView = "costCenter";
      } else if (view === "costCenter" && filters.client) {
        onSelectedViewChange({ key: "client", display: "Client" });
        newView = "client";
      }

      const updatedAdvancedFilterOptions = getAdvancedFilterOptions(
        suggestions,
        insights,
        advancedFilters,
      );

      onAdvancedFiltersChange([
        ...updatedAdvancedFilterOptions
          .filter((filter) => Object.keys(filters).includes(filter.field))
          .map((filter) => ({
            key: filter.name,
            matcher: "is",
            value: filters[filter.field],
            field: filter.field,
            label: filters[filter.field].toLocaleLowerCase(),
          })),
      ]);
      setInsightFromOverview(null);
    },
    [selectedView, suggestions, insights, advancedFilters],
  );

  useEffect(() => {
    if (insightFromOverview) {
      const tag = insightFromOverview.tag;
      if (tabs.find((t) => t.key === tag)) {
        setSelectedTab(tag);
        return;
      }

      const tagParam = initialTagRef.current;
      if (tagParam && tabs.length > 0) {
        const matchingTab = tabs.find(
          (t) => t.key.toLowerCase() === tagParam.toLowerCase(),
        );
        if (matchingTab) {
          setSelectedTab(matchingTab.key);
          hasAppliedTagParam.current = true;
          return;
        }
      }

      setSelectedTab("All");
    }
  }, [insightFromOverview, JSON.stringify(tabs)]);

  useEffect(() => {
    if (insights?.length && selectedPersonaType === "ta_lead") {
      onSelectedViewChange((sv) =>
        !sv ? { key: "all", display: "All" } : sv,
      );
    }
  }, [insights, selectedPersonaType]);

  useEffect(() => {
    const doesTabExist = tabs.find((tab) => tab.key === selectedTab);
    if (!!filteredInsights?.length && !doesTabExist) {
      setSelectedTab("All");
    }
  }, [JSON.stringify(filteredInsights), tabs, selectedTab]);

  useEffect(() => {
    if (insight) {
      setInsightFromOverview(insight);
    }
  }, [JSON.stringify(insight)]);

  useEffect(() => {
    Mixpanel.trackEvent("PA Insights Page Opened");
  }, []);

  return (
    <Container>
      <TopHeader>

        <AdvancedFilters
          filters={advancedFilterOptions}
          disabled={false}
          value={advancedFilters}
          onChange={(filters) => {
            onAdvancedFiltersChange(filters);
            setInsightFromOverview(null);
          }}
        />
      </TopHeader>
      <Body>
        {!isInsightsLoading && !!insights?.length && (
          <>
            <Header>
              <FiltersContainer>
                {!!tabsWithFilteredCounts?.length && (
                  <TabsRow>
                    {tabsWithFilteredCounts.map((tab) => (
                      <Tab
                        key={tab.key}
                        selected={selectedTab === tab.key}
                        onClick={() => {
                          setSelectedTab(tab.key);
                          setSearchParams((prev) => {
                            const params = new URLSearchParams(prev);
                            if (tab.key === "All") {
                              params.delete("tag");
                            } else {
                              params.set("tag", tab.key);
                            }
                            return params;
                          });
                          initialTagRef.current = tab.key === "All" ? null : tab.key;
                        }}
                      >
                        {INSIGHT_TAG_MAP[tab.label]?.label || tab.label}
                        {` (${tab.count})`}
                      </Tab>
                    ))}
                  </TabsRow>
                )}
                {selectedPersonaType === "ta_lead" && (
                  <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <Typography variant="body2" color="text.secondary">
                      View by:
                    </Typography>
                    <Dropdown
                      idKey="key"
                      valueKey="display"
                      options={VIEW_OPTIONS}
                      selected={selectedView || VIEW_OPTIONS[0]}
                      onChange={(option) => onSelectedViewChange(option)}
                      customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                    />
                  </Box>
                )}
              </FiltersContainer>
              {!!insightsByTab?.length && (
                <FocusAreasContainer>
                  {!!uniqueFocusAreas?.length ? (
                    <FocusAreasLeft>
                      <FocusAreasLabel>My focus areas :</FocusAreasLabel>
                      <FocusAreasChipsWrapper>
                        {canScrollLeft && (
                          <ScrollButton
                            onClick={() => handleScrollFocusAreas("left")}
                          >
                            <Icon
                              name="chevron-left-black"
                              height={14}
                              width={14}
                            />
                          </ScrollButton>
                        )}
                        <FocusAreasChipsContainer ref={focusAreasRef}>
                          {uniqueFocusAreas.map((focusArea) => (
                            <FocusAreaChip
                              key={focusArea}
                              selected={selectedFocusAreas.includes(focusArea)}
                              onClick={() => handleFocusAreaClick(focusArea)}
                            >
                              {INSIGHT_TAG_MAP[focusArea]?.label || focusArea}
                              <Icon name="info" height={14} width={14} />
                            </FocusAreaChip>
                          ))}
                        </FocusAreasChipsContainer>
                        {canScrollRight && (
                          <ScrollButton
                            onClick={() => handleScrollFocusAreas("right")}
                          >
                            <Icon
                              name="chevron-right-blue"
                              height={14}
                              width={14}
                            />
                          </ScrollButton>
                        )}
                      </FocusAreasChipsWrapper>
                    </FocusAreasLeft>
                  ) : null}
                  <SwitchesContainer>
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: "8px" }}
                    >
                      <Switch
                        checked={sortOnPriority}
                        // value={sortOnPriority}
                        label="Sort by Priority"
                        onChange={() => setSortOnPriority(!sortOnPriority)}
                      />
                      <Typography variant="body1Regular" color="text.dark">
                        Sort by Priority
                      </Typography>
                    </Box>
                    {hasImmediateActionsInTab && (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                        }}
                      >
                        <Switch
                          checked={immediateActionsOnly}
                          // value={immediateActionsOnly}
                          label="Immediate actions only"
                          onChange={() =>
                            setImmediateActionsOnly(!immediateActionsOnly)
                          }
                        />
                        <Typography variant="body1Regular" color="text.dark">
                          Immediate actions only
                        </Typography>
                      </Box>
                    )}
                  </SwitchesContainer>
                </FocusAreasContainer>
              )}
            </Header>
          </>
        )}
        {!isInsightsLoading &&
          !!filteredInsights?.length &&
          !insightsByTab?.length && (
            <EmptyContainer>
              <EmptyStateWithSVG text="No Insights and recommendations to show here" />
            </EmptyContainer>
          )}
        {!!insightsByTab?.length && (
          <>
            <CardList>
              {paginatedInsightsWithKeys.map(({ insight, key }) => (
                <InsightsCard
                  key={key}
                  insight={insight}
                  personaType={selectedPersonaType}
                  onClick={() => onDetailedInsights(insight)}
                />
              ))}
            </CardList>
            <PaginationContainer>
              <ItemsPerPage>
                Items per page:
                <Dropdown
                  idKey="value"
                  valueKey="label"
                  options={[
                    { value: 10, label: "10" },
                    { value: 20, label: "20" },
                    { value: 50, label: "50" },
                  ]}
                  selected={{ value: itemsPerPage, label: `${itemsPerPage}` }}
                  onChange={(option) => handleItemsPerPageChange(option.value)}
                />
              </ItemsPerPage>
              <PaginationInfo>
                {startIndex + 1} - {endIndex} of {totalItems}
              </PaginationInfo>
              <PaginationControls>
                <PaginationButton
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <Icon name="arrow-left" height={14} width={14} />
                </PaginationButton>
                <PaginationButton
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  <Icon name="arrow-right" height={14} width={14} />
                </PaginationButton>
              </PaginationControls>
            </PaginationContainer>
          </>
        )}
        {isInsightsLoading && (
          <EmptyContainer>
            <Loader size="medium" />
          </EmptyContainer>
        )}
        {!isInsightsLoading && !filteredInsights?.length && (
          <EmptyContainer>
            <EmptyStateWithSVG />
          </EmptyContainer>
        )}
      </Body>
    </Container>
  );
};

export default InsightsRecommendations;
