import React, {
  useState,
  useMemo,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { useShallow } from "zustand/react/shallow";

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
} from "./helpers";
import { INSIGHT_TAG_MAP, PRIORITY_COLOR_MAP } from "../../constants";
import { MOCKcurrentInsights } from "./mockdata";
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
  const { globalFilters } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    })),
  );
  const [selectedTab, setSelectedTab] = useState("All");
  const [sortOnPriority, setSortOnPriority] = useState(true);
  const [insightFromOverview, setInsightFromOverview] = useState(null);
  const [selectedFocusAreas, setSelectedFocusAreas] = useState([]);
  const [immediateActionsOnly, setImmediateActionsOnly] = useState(false);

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

  const {
    data: { data: { data: apiInsights = [] } = {} } = {},
    isPending: isInsightsLoading
  } = useFetchInsightsAndRecommendations(
    buildInsightsPayload({ filters: globalFilters }),
  );

  // TODO: Remove mock data and use apiInsights when API is ready
  // Pass persona type and ID to get persona-specific insights
  console.log("selectedPersonaType", { selectedPersonaType, selectedPersona });
  const insights = useMemo(() => {
    const personaConfig = {
      personaType: selectedPersonaType,
      managerId:
        selectedPersonaType === "manager" ? selectedPersona?.id : undefined,
      recruiterId:
        selectedPersonaType === "recruiter" ? selectedPersona?.id : undefined,
    };
    return MOCKcurrentInsights(personaConfig);
  }, [selectedPersonaType, selectedPersona]);
  console.log("selectedPersonaTypeinsights", insights);

  const advancedFilterOptions = useMemo(() => {
    return getAdvancedFilterOptions(suggestions, insights, advancedFilters);
  }, [suggestions, insights, advancedFilters]);

  const filteredInsights = useMemo(() => {
    if (!selectedView) return [];
    const filtered = filterInsights({
      insights,
      advancedFilters,
      selectedView,
      sortOnPriority,
    });
    return filtered;
  }, [insights, advancedFilters, selectedView, sortOnPriority]);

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

  // Get unique focus areas from all insights
  const uniqueFocusAreas = useMemo(() => {
    if (!filteredInsights?.length) return [];
    const allFocusAreas = filteredInsights.flatMap(
      (insight) => insight.focus_areas || [],
    );
    return [...new Set(allFocusAreas)];
  }, [filteredInsights]);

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

  const insightsByTab = useMemo(() => {
    if (!filteredInsights?.length) return [];

    let result = filteredInsights;

    // Filter by selected tab
    if (selectedTab !== "All") {
      result = result.filter((insight) => insight.tag === selectedTab);
    }

    // Filter by selected focus areas (if any selected)
    if (selectedFocusAreas.length > 0) {
      result = result.filter((insight) =>
        insight.focus_areas?.some((area) => selectedFocusAreas.includes(area)),
      );
    }

    // Filter by immediate actions only
    if (immediateActionsOnly) {
      result = result.filter((insight) => {
        // const recommendations = JSON.parse(insight?.Recommendations || "[]");
        const recommendations = insight?.Recommendations || [];
        return recommendations?.some(
          (recommendation) => recommendation.actionType === "Tangible",
        );
      });
    }

    return result;
  }, [filteredInsights, selectedTab, selectedFocusAreas, immediateActionsOnly]);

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
      } else {
        setSelectedTab("All");
      }
    }
  }, [insightFromOverview, JSON.stringify(tabs)]);

  useEffect(() => {
    if (insights?.length) {
      onSelectedViewChange((sv) =>
        !sv ? { key: "client", display: "Client" } : sv,
      );
    }
  }, [insights]);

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
            {/* <Overview
                data={insights}
                config={{ clientFilterKey: "client", costCenterFilterKey: "costCenter", priorityFilterKey: "priority" }}
                filters={advancedFilters}
                onFilterChange={handleFilterChange}
              /> */}
            <Header>
              <FiltersContainer>
                {!!tabs?.length && (
                  <TabsRow>
                    {tabs.map((tab) => (
                      <Tab
                        key={tab.key}
                        selected={selectedTab === tab.key}
                        onClick={() => setSelectedTab(tab.key)}
                      >
                        {INSIGHT_TAG_MAP[tab.label]?.label || tab.label}
                        {` (${tab.count})`}
                      </Tab>
                    ))}
                  </TabsRow>
                )}
              </FiltersContainer>
              {!!uniqueFocusAreas?.length && (
                <FocusAreasContainer>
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
                    <Box
                      sx={{ display: "flex", alignItems: "center", gap: "8px" }}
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
                  </SwitchesContainer>
                </FocusAreasContainer>
              )}
            </Header>
          </>
        )}
        {!!insightsByTab?.length && (
          <>
            <CardList>
              {paginatedInsights.map((insight) => (
                <InsightsCard
                  key={insight?.Title || insight?.ID}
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
