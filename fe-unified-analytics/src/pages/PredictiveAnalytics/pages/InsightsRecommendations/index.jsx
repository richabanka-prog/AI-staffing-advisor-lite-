import React, { useState, useMemo, useEffect, useCallback, useRef } from "react";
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
  RecruiterEmptyContent,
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
import { Info as InfoOutLinedIcon } from "lucide-react";

// import Switch from "../../../../components/common/Switch";
import { Box, Switch, Typography } from "@mui/material";
import Dropdown from "../../../../components/common/Dropdown";
import AdvancedFilters from "../../components/AdvancedFilters";
import Loader from "../../../../components/common/Loader";
import FocusAreaTooltip from "../../components/FocusAreaTooltip";

import {
  getAdvancedFilterOptions,
  filterInsights,
  buildSuggestionsPayload,
  insightHasImmediateAction,
  getInsightsWidget,
  buildInsightsWidgetPayload,
} from "./helpers";
import { INSIGHT_TAG_MAP, PRIORITY_COLOR_MAP } from "../../constants";
import { useGlobalFiltersStore, useGlobalDataStore } from "../../../../stores/global";
import { useFetchPredictiveAnalyticsSuggestions } from "../../../../api/predictiveAnalytics";
import Mixpanel from "../../../../services/MixPanel";
import EmptyStateWithSVG from "../../components/EmptyStateWithSVG";
import { Check } from "lucide-react";
import { useFetchWidgetData, useFetchWidgetsForDashboard } from "../../../../api/common";
import { PREDICTIVE_ANALYTICS_IDENTIFIERS } from "../../../../constants/AppConstants";
import { getDashboardIdForProduct } from "../../../../utils/helpers";

// TA Lead / Manager persona – portfolio-level focus areas and tooltips
const FOCUS_AREA_TOOLTIPS = {
  "Order Management":
    "Portfolio-level order lifecycle actions including untouched, stale, and requirement reviews.",
  Sourcing:
    "Team-wide sourcing strategy improvements targeting volume, quality, or specialized skills.",
  Compensation:
    "Market competitiveness analysis and Salary structure adjustments across portfolios.",
  "Client Communication":
    "Strategic client relationship management to improve processes and set realistic expectations.",
  "Recruiter Management":
    "Direct recruiter oversight including coaching, capacity planning, and performance optimization.",
};

// Recruiter persona – individual-level focus areas and tooltips
const FOCUS_AREA_TOOLTIPS_RECRUITER = {
  "Untouched Order": "Orders with zero candidate activity requiring immediate sourcing initiation.",
  "Stale Order": "Orders open 180+ days needing strategic review for recovery or closure decision.",
  "Funnel Bottleneck":
    "Candidates stuck at specific stages requiring intervention to unblock progression.",
  Withdrawal:
    "High candidate drop-off rate requiring root cause analysis and pipeline replenishment.",
  Sourcing: "Actions to increase candidate volume or improve sourcing quality and targeting.",
  Compensation:
    "Salary transparency or market-rate adjustments needed to improve candidate attraction.",
  "Client Communication":
    "Client engagement required to accelerate approvals, feedback, or expectation alignment.",
};

const TAB_TOOLTIPS = {
  "Funnel Bottleneck": "Orders that have candidates stuck at specific funnel stage.",
  Withdrawal: "Orders with high candidate drop-off.",
  Risk: "Orders with high likelihood of unfilled positions.",
  "Quick Win": "Low-risk orders that can be closed quickly with focused attention.",
  "Recruiter Overload": "Recruiters managing significantly more orders than optimal capacity.",
};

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
    }))
  );

  const { dashboards } = useGlobalDataStore(
    useShallow((state) => ({
      dashboards: state.dashboards,
    }))
  );
  const [selectedTab, setSelectedTab] = useState("All");
  const [sortOnPriority, setSortOnPriority] = useState(true);
  const [insightFromOverview, setInsightFromOverview] = useState(null);
  const [selectedFocusAreas, setSelectedFocusAreas] = useState([]);
  const [immediateActionsOnly, setImmediateActionsOnly] = useState(false);
  // Capture focus_area query param from the URL on first render,
  // before any effects can modify the URL search params.
  const initialFocusAreaRef = useRef(new URLSearchParams(window.location.search).get("focus_area"));
  const hasAppliedFocusAreaParam = useRef(false);

  const initialTagRef = useRef(new URLSearchParams(window.location.search).get("tag"));
  const hasAppliedTagParam = useRef(false);

  // `?recruiterId=` from a "View insights for recruiter" CTA (Overview RecruiterBandwidthV3
  // / Analytics AllRecruitersInTeamTable). Capture once so we can scope the list to that
  // recruiter even after we strip the param from the URL.
  const initialRecruiterIdRef = useRef(
    new URLSearchParams(window.location.search).get("recruiterId")
  );
  const hasClearedRecruiterIdRef = useRef(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  const focusAreasRef = useRef(null);
  const insightsBodyRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const {
    data: { data: { insights: widgetList = [] } = {} } = {},
    isPending: isWidgetsForDashboardLoading,
  } = useFetchWidgetsForDashboard({
    productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    dashboardId: getDashboardIdForProduct({
      dashboards,
      filters: globalFilters,
      productId: PREDICTIVE_ANALYTICS_IDENTIFIERS.productKey,
    }),
  });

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

  const { data: { data: suggestions = [] } = {}, isPending: isSuggestionsLoading } =
    useFetchPredictiveAnalyticsSuggestions(buildSuggestionsPayload({ filters: globalFilters }));

  // Get the insights widget from apiDashboards
  const insightsWidget = useMemo(() => {
    return getInsightsWidget({ dashboards: widgetList });
  }, [widgetList]);

  // Build combined filters with persona info
  const combinedFilters = useMemo(() => {
    const filters = { ...globalFilters };

    if (selectedPersonaType === "manager" && selectedPersona?.id) {
      filters.managerId = selectedPersona.id;
    }
    if (selectedPersonaType === "recruiter" && selectedPersona?.id) {
      filters.recruiterId = selectedPersona.id;
    }

    // A "View insights for recruiter X" CTA scopes the list to that recruiter — the
    // URL value wins over the persona default (e.g. a Manager viewing recruiter X).
    // recruiterId flows to the payload + queryKey via the apiBuilder's ADDITIONAL_FILTERS.
    if (initialRecruiterIdRef.current) {
      filters.recruiterId = initialRecruiterIdRef.current;
    }

    return filters;
  }, [globalFilters, selectedPersonaType, selectedPersona]);

  // Clear-on-consume: strip ?recruiterId= from the URL once (the value is held in
  // initialRecruiterIdRef so the scoping survives), mirroring focus_area/tag/open_insight_id.
  useEffect(() => {
    if (hasClearedRecruiterIdRef.current) return;
    hasClearedRecruiterIdRef.current = true;
    if (searchParams.get("recruiterId")) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete("recruiterId");
          return next;
        },
        { replace: true }
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Build widget payload
  const widgetPayload = useMemo(() => {
    return buildInsightsWidgetPayload({
      filters: combinedFilters,
      widget: insightsWidget,
      enabled: !!insightsWidget,
    });
  }, [combinedFilters, insightsWidget]);

  // Fetch insights using the widget API
  const { data: insightsResponse, isLoading: isInsightsLoading } =
    useFetchWidgetData(widgetPayload);

  // Parse the response data
  const insights = useMemo(() => {
    const data = insightsResponse?.data?.data || [];
    return data;
  }, [insightsResponse]);

  const advancedFilterOptions = useMemo(() => {
    return getAdvancedFilterOptions(suggestions, insights, advancedFilters, selectedPersonaType);
  }, [suggestions, insights, advancedFilters, selectedPersonaType]);

  const filteredInsights = useMemo(() => {
    // For manager and recruiter, apply advanced filters (jobs/recruiter, priority, recruiter_bandwidth) via filterInsights with view "all"
    if (selectedPersonaType === "manager" || selectedPersonaType === "recruiter") {
      return filterInsights({
        insights: insights || [],
        advancedFilters,
        selectedView: { key: "all" },
        sortOnPriority,
      });
    }

    // For TA Lead view, apply full filtering (including when View by is "All")
    const effectiveView = selectedView || VIEW_OPTIONS[0];
    return filterInsights({
      insights: insights || [],
      advancedFilters,
      selectedView: effectiveView,
      sortOnPriority,
    });
  }, [insights, advancedFilters, selectedView, sortOnPriority, selectedPersonaType]);

  const tabs = useMemo(() => {
    if (!filteredInsights?.length) {
      return [{ label: "All", key: "All", count: 0 }];
    }
    const all = {
      label: "All",
      key: "All",
      count: filteredInsights.length,
    };
    const uniqueTags = [...new Set(filteredInsights.map((insight) => insight.tag))];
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
        count: filteredInsights.filter((insight) => insight.tag === tag[0]).length,
      }));
    return [all, ...tags];
  }, [filteredInsights]);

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
          try {
            areas = JSON.parse(areas);
          } catch {
            return false;
          }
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
    () => !!insightsByTab?.length && insightsByTab.some(insightHasImmediateAction),
    [insightsByTab]
  );

  // Get focus areas with counts from insights in the current tab (Map: focusArea -> count)
  const focusAreasWithCount = useMemo(() => {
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
    const map = new Map();
    allFocusAreas.forEach((area) => {
      map.set(area, (map.get(area) ?? 0) + 1);
    });
    return map;
  }, [insightsByTab]);

  const uniqueFocusAreas = useMemo(() => [...focusAreasWithCount.keys()], [focusAreasWithCount]);

  // Apply focus_area query param when uniqueFocusAreas data becomes available.
  // The param is a one-time seed into state; clear it from the URL afterwards so a
  // refresh doesn't re-apply a stale filter (mirrors the open_insight_id pattern).
  useEffect(() => {
    if (hasAppliedFocusAreaParam.current) return;
    const focusAreaParam = initialFocusAreaRef.current;
    if (!focusAreaParam || uniqueFocusAreas.length === 0) return;

    const matchingArea = uniqueFocusAreas.find(
      (area) => area.toLowerCase() === focusAreaParam.toLowerCase()
    );
    if (matchingArea) {
      setSelectedFocusAreas((prev) =>
        prev.includes(matchingArea) ? prev : [...prev, matchingArea]
      );
    }
    hasAppliedFocusAreaParam.current = true;
    if (searchParams.get("focus_area")) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete("focus_area");
          return next;
        },
        { replace: true }
      );
    }
    // One-shot seed (ref-gated); intentionally not re-run when searchParams changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [uniqueFocusAreas]);

  useEffect(() => {
    if (hasAppliedTagParam.current) return;
    const tagParam = initialTagRef.current;
    if (!tagParam || tabs.length === 0) return;

    const matchingTab = tabs.find((tab) => tab.key.toLowerCase() === tagParam.toLowerCase());
    if (matchingTab) {
      setSelectedTab(matchingTab.key);
    }
    hasAppliedTagParam.current = true;
    if (searchParams.get("tag")) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.delete("tag");
          return next;
        },
        { replace: true }
      );
    }
    // One-shot seed (ref-gated); intentionally not re-run when searchParams changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
      prev.includes(focusArea) ? prev.filter((area) => area !== focusArea) : [...prev, focusArea]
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
        [item?.Title, item?.Entity, item?.tag, item?.["Insight Date"]].filter(Boolean).join("|") ||
        `insight-${startIndex + index}`;

      const duplicateCount = seenKeys.get(baseKey) || 0;
      seenKeys.set(baseKey, duplicateCount + 1);

      return {
        insight: item,
        key: duplicateCount === 0 ? baseKey : `${baseKey}-${duplicateCount}`,
      };
    });
  }, [paginatedInsights, startIndex]);

  // Reset to first page when filters change (including advanced filters)
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedTab, selectedFocusAreas, immediateActionsOnly, selectedPersonaType, advancedFilters]);

  // Scroll insights area to top when page changes (e.g. after clicking pagination)
  useEffect(() => {
    insightsBodyRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [currentPage]);

  // Open Detailed Insights drawer when open_insight_id is in URL (e.g. from Priority Actions View Details)
  useEffect(() => {
    const openInsightId = searchParams.get("open_insight_id");
    if (!openInsightId || isInsightsLoading || !insights?.length) return;

    const fullInsight = insights.find(
      (i) =>
        i?.insight_id === openInsightId || i?.insightId === openInsightId || i?.ID === openInsightId
    );
    if (fullInsight && onDetailedInsights) {
      onDetailedInsights(fullInsight);
    }
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.delete("open_insight_id");
      return next;
    });
  }, [insights, isInsightsLoading, searchParams, onDetailedInsights, setSearchParams]);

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
      if (selectedPersonaType === "ta_lead") {
        const view = selectedView.key;
        if (view === "client" && filters.costCenter) {
          onSelectedViewChange({ key: "costCenter", display: "Cost center" });
        } else if (view === "costCenter" && filters.client) {
          onSelectedViewChange({ key: "client", display: "Client" });
        }
      }

      const updatedAdvancedFilterOptions = getAdvancedFilterOptions(
        suggestions,
        insights,
        advancedFilters,
        selectedPersonaType
      );

      onAdvancedFiltersChange([
        ...updatedAdvancedFilterOptions
          .filter((filter) => Object.keys(filters).includes(filter.field))
          .map((filter) => ({
            key: filter.name,
            matcher: "is",
            value: filters[filter.field],
            field: filter.field,
            label: String(filters[filter.field] ?? "").toLowerCase(),
          })),
      ]);
      setInsightFromOverview(null);
    },
    [
      selectedPersonaType,
      selectedView,
      suggestions,
      insights,
      advancedFilters,
      onSelectedViewChange,
      onAdvancedFiltersChange,
    ]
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
        const matchingTab = tabs.find((t) => t.key.toLowerCase() === tagParam.toLowerCase());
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
      onSelectedViewChange((sv) => (!sv ? { key: "all", display: "All" } : sv));
    }
  }, [insights, selectedPersonaType]);

  // Reset every Insights filter when the persona changes — keyed on persona TYPE *and* identity
  // so Manager 1 -> Manager 2 (same type) resets too, not just TA Lead <-> Manager <-> Recruiter.
  // Clears the advanced-filter chips plus the persona-agnostic UI selections (tag tab, focus-area
  // chips, immediate-actions toggle, pagination) so a persona switch lands on a clean slate.
  const prevPersonaKeyRef = useRef(`${selectedPersonaType || ""}|${selectedPersona?.id || ""}`);
  useEffect(() => {
    const personaKey = `${selectedPersonaType || ""}|${selectedPersona?.id || ""}`;
    if (prevPersonaKeyRef.current !== personaKey) {
      prevPersonaKeyRef.current = personaKey;
      onAdvancedFiltersChange([]);
      setSelectedTab("All");
      setSelectedFocusAreas([]);
      setImmediateActionsOnly(false);
      setCurrentPage(1);
    }
  }, [selectedPersonaType, selectedPersona?.id, onAdvancedFiltersChange]);

  useEffect(() => {
    const doesTabExist = tabs.find((tab) => tab.key === selectedTab);
    if (!!filteredInsights?.length && !doesTabExist) {
      setSelectedTab("All");
      setSelectedFocusAreas([]);
      setImmediateActionsOnly(false);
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
      <Body ref={insightsBodyRef}>
        {!isInsightsLoading && filteredInsights?.length === 0 && (
          <>
            <Header>
              <FiltersContainer>
                {!!tabs?.length && (
                  <TabsRow>
                    {tabs.map((tab) => {
                      const tabButton = (
                        <Tab
                          key={tab.key}
                          selected={selectedTab === tab.key}
                          onClick={() => {
                            setSelectedTab(tab.key);
                            setSelectedFocusAreas([]);
                            setImmediateActionsOnly(false);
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
                      );
                      return TAB_TOOLTIPS[tab.key] ? (
                        <FocusAreaTooltip
                          key={tab.key}
                          title={INSIGHT_TAG_MAP[tab.label]?.label || tab.label}
                          description={TAB_TOOLTIPS[tab.key]}
                        >
                          {tabButton}
                        </FocusAreaTooltip>
                      ) : (
                        tabButton
                      );
                    })}
                  </TabsRow>
                )}
              </FiltersContainer>
            </Header>
            <RecruiterEmptyContent>
              <EmptyStateWithSVG
                text="No Insights and recommendations to show here"
                subtext="Looks like there are currently no insights available for your orders. Check back later for updates!"
              />
            </RecruiterEmptyContent>
            <PaginationContainer>
              <ItemsPerPage>
                Items per page:
                <Dropdown
                  idKey="value"
                  valueKey="label"
                  options={[{ value: 0, label: "0" }]}
                  selected={{ value: 0, label: "0" }}
                  onChange={() => {}}
                />
              </ItemsPerPage>
              <PaginationInfo>1 of 1</PaginationInfo>
              <PaginationControls>
                <PaginationButton disabled>
                  <Icon name="arrow-left" height={14} width={14} />
                </PaginationButton>
                <PaginationButton disabled>
                  <Icon name="arrow-right" height={14} width={14} />
                </PaginationButton>
              </PaginationControls>
            </PaginationContainer>
          </>
        )}
        {!isInsightsLoading && !!filteredInsights?.length && (
          <>
            <Header>
              <FiltersContainer>
                {!!tabs?.length && (
                  <TabsRow>
                    {tabs.map((tab) => {
                      const tabButton = (
                        <Tab
                          key={tab.key}
                          selected={selectedTab === tab.key}
                          onClick={() => {
                            setSelectedTab(tab.key);
                            setSelectedFocusAreas([]);
                            setImmediateActionsOnly(false);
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
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: "4px",
                              cursor: "pointer",
                            }}
                          >
                            {INSIGHT_TAG_MAP[tab.label]?.label || tab.label}
                            {` (${tab.count})`}
                            {tab.key !== "All" ? (
                              <InfoOutLinedIcon height={14} width={14} color="#718096" />
                            ) : null}
                          </Box>
                        </Tab>
                      );
                      return TAB_TOOLTIPS[tab.key] ? (
                        <FocusAreaTooltip
                          key={tab.key}
                          title={INSIGHT_TAG_MAP[tab.label]?.label || tab.label}
                          description={TAB_TOOLTIPS[tab.key]}
                        >
                          {tabButton}
                        </FocusAreaTooltip>
                      ) : (
                        tabButton
                      );
                    })}
                  </TabsRow>
                )}
                {selectedPersonaType === "ta_lead" && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      marginBottom: "0.5rem",
                    }}
                  >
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
                  <Box
                    sx={{
                      flex: 1,
                      minWidth: 0,
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    {!!uniqueFocusAreas?.length ? (
                      <FocusAreasLeft>
                        <FocusAreasLabel>Focus areas :</FocusAreasLabel>
                        <FocusAreasChipsWrapper>
                          {canScrollLeft && (
                            <ScrollButton onClick={() => handleScrollFocusAreas("left")}>
                              <Icon name="chevron-left-black" height={14} width={14} />
                            </ScrollButton>
                          )}
                          <FocusAreasChipsContainer ref={focusAreasRef}>
                            {uniqueFocusAreas.map((focusArea) => (
                              <span key={focusArea} style={{ flexShrink: 0 }}>
                                <FocusAreaTooltip
                                  title={
                                    FOCUS_AREA_TOOLTIPS[focusArea] ||
                                    FOCUS_AREA_TOOLTIPS_RECRUITER[focusArea]
                                      ? INSIGHT_TAG_MAP[focusArea]?.label || focusArea
                                      : undefined
                                  }
                                  description={
                                    selectedPersonaType === "recruiter"
                                      ? (FOCUS_AREA_TOOLTIPS_RECRUITER[focusArea] ??
                                        FOCUS_AREA_TOOLTIPS[focusArea])
                                      : FOCUS_AREA_TOOLTIPS[focusArea]
                                  }
                                >
                                  <FocusAreaChip
                                    selected={selectedFocusAreas.includes(focusArea)}
                                    onClick={() => handleFocusAreaClick(focusArea)}
                                  >
                                    {selectedFocusAreas.includes(focusArea) && (
                                      <Check size={14.6} />
                                    )}
                                    {INSIGHT_TAG_MAP[focusArea]?.label || focusArea} (
                                    {focusAreasWithCount.get(focusArea) ?? 0})
                                    <InfoOutLinedIcon height={14} width={14} color="#718096" />
                                  </FocusAreaChip>
                                </FocusAreaTooltip>
                              </span>
                            ))}
                          </FocusAreasChipsContainer>
                          {canScrollRight && (
                            <ScrollButton onClick={() => handleScrollFocusAreas("right")}>
                              <Icon name="chevron-right-blue" height={14} width={14} />
                            </ScrollButton>
                          )}
                        </FocusAreasChipsWrapper>
                      </FocusAreasLeft>
                    ) : null}
                  </Box>
                  <SwitchesContainer>
                    <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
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
                          onChange={() => setImmediateActionsOnly(!immediateActionsOnly)}
                        />
                        <Typography variant="body1Regular" color="text.dark">
                          Immediate fixes only
                        </Typography>
                      </Box>
                    )}
                  </SwitchesContainer>
                </FocusAreasContainer>
              )}
            </Header>
          </>
        )}
        {!isInsightsLoading && !!filteredInsights?.length && !insightsByTab?.length && (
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
                  customOptionsContainerStyle={{
                    bottom: "100%",
                    top: "auto",
                    marginBottom: "8px",
                  }}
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
      </Body>
    </Container>
  );
};

export default InsightsRecommendations;
