import React, { useState, useMemo, useEffect, useCallback } from 'react';
import format from 'date-fns/format';
import { useShallow } from "zustand/react/shallow";

import {
  Container,
  Header,
  TabsRow,
  Tab,
  CardList,
  Card,
  CardIcon,
  CardContent,
  CardTitle,
  CardDescription,
  CardTag,
  FiltersContainer,
  RightContainer,
  InfoContainer,
  EmptyContainer,
  Body,
} from './styles';

import Icon from '../../../../components/common/Icon';
import Title from '../../../../components/common/Title';
import Switch from '../../../../components/common/Switch';
import Dropdown from '../../../../components/common/Dropdown';
import AdvancedFilters from '../../components/AdvancedFilters';
import Loader from '../../../../components/common/Loader';
import WidgetEmptyState from '../../../../components/common/WidgetEmptyState';
import Overview from './widgets/Overview';

import { buildInsightsPayload, getAdvancedFilterOptions, filterInsights, buildSuggestionsPayload } from "./helpers";
import { INSIGHT_TAG_MAP, PRIORITY_COLOR_MAP } from '../../constants';
import { useGlobalFiltersStore } from '../../../../stores/global';
import { useFetchInsightsAndRecommendations, useFetchPredictiveAnalyticsSuggestions } from '../../../../api/predictiveAnalytics';

const ICON_MAP = {
  "Critical": "critical",
  "Conversion drop": "trend-down-yellow",
  "Quick wins": "check-circle",
  "Proactive": "proactive",
}

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const InsightsRecommendations = ({
  insight,
  onDetailedInsights
}) => {
  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [selectedTab, setSelectedTab] = useState('All');
  const [advancedFilters, setAdvancedFilters] = useState([]);
  const [selectedView, setSelectedView] = useState(null);
  const [sortOnPriority, setSortOnPriority] = useState(true);
  const [insightFromOverview, setInsightFromOverview] = useState(null);

  const {
    data: { data: suggestions = [] } = {},
    isLoading: isSuggestionsLoading
  } =
    useFetchPredictiveAnalyticsSuggestions(buildSuggestionsPayload({ filters: globalFilters }));

  const {
    data: { data: { data: insights = [] } = {} } = {},
    isLoading: isInsightsLoading
  } = useFetchInsightsAndRecommendations(
    buildInsightsPayload({ filters: globalFilters }),
  );

  const advancedFilterOptions = useMemo(() => {
    if (!selectedView) return []
    return getAdvancedFilterOptions(selectedView.key, suggestions, insights)
  }, [selectedView?.key, suggestions, insights])

  const filteredInsights = useMemo(() => {
    if (!selectedView) return []
    const filtered = filterInsights({
      insights,
      advancedFilters,
      selectedView,
      sortOnPriority
    })
    return filtered
  }, [insights, advancedFilters, selectedView, sortOnPriority])

  const tabs = useMemo(() => {
    if (!filteredInsights?.length) return []
    const all = {
      label: "All",
      key: "All",
      count: filteredInsights.length
    }
    const uniqueTags = [...new Set(filteredInsights.flatMap(insight => JSON.parse(insight.Tags)))]
    const mainTags = Object.entries(INSIGHT_TAG_MAP).slice(0, 5).reduce((acc, item) => {
      acc[item[0]] = item[1]
      return acc
    }, {})
    const tags = Object.entries(mainTags)
      .filter(tag => !!uniqueTags?.includes(tag[0]))
      .map(tag => ({
        label: tag[1].label,
        key: tag[0],
        count: filteredInsights.filter(insight => insight.Tags.includes(tag[0])).length
      }))
    return [all, ...tags]
  }, [filteredInsights])

  const insightsByTab = useMemo(() => {
    if (!filteredInsights?.length) return []
    if (selectedTab !== "All") {
      return filteredInsights.filter(insight => JSON.parse(insight.Tags).includes(selectedTab))
    }
    return filteredInsights
  }, [filteredInsights, selectedTab])

  const handleViewSelection = (option) => {
    setSelectedView(option)
    setAdvancedFilters([])
    setInsightFromOverview(null)
  }

  const handleFilterChange = useCallback((filters) => {
    const view = selectedView.key
    let newView = view

    if (view === "client" && filters.costCenter) {
      setSelectedView({ key: "costCenter", display: "Cost center" })
      newView = "costCenter"
    } else if (view === "costCenter" && filters.client) {
      setSelectedView({ key: "client", display: "Client" })
      newView = "client"
    }
    const updatedAdvancedFilterOptions = getAdvancedFilterOptions(newView, suggestions)
    setAdvancedFilters([
      ...updatedAdvancedFilterOptions
        .filter(filter => Object.keys(filters).includes(filter.field))
        .map(filter => ({
          key: filter.name,
          matcher: "is",
          value: filters[filter.field],
          field: filter.field,
          label: filters[filter.field].toLocaleLowerCase()
        })),
    ])
    setInsightFromOverview(null)
  }, [selectedView, suggestions])

  useEffect(() => {
    if (insightFromOverview) {
      const tag = JSON.parse(insightFromOverview.Tags)[0]
      if (tabs.find(t => t.key === tag)) {
        setSelectedTab(tag)
        return
      } else {
        setSelectedTab("All")
      }
    }
  }, [insightFromOverview, JSON.stringify(tabs)])

  useEffect(() => {
    if (insights?.length && !selectedView) {
      const savedView = sessionStorage.getItem('insightsSelectedView');
      if (savedView) {
        try {
          setSelectedView(JSON.parse(savedView));
        } catch (error) {
          console.error("Failed to parse saved view from sessionStorage:", error);
          setSelectedView({ key: "client", display: "Client" });
        }
      } else {
        setSelectedView({ key: "client", display: "Client" });
      }
    }
  }, [insights])

  useEffect(() => {
    const doesTabExist = tabs.find(tab => tab.key === selectedTab)
    if (!!filteredInsights?.length && !doesTabExist) {
      setSelectedTab("All")
    }
  }, [JSON.stringify(filteredInsights), tabs, selectedTab])

  useEffect(() => {
    if (insight) {
      setInsightFromOverview(insight)
    }
  }, [JSON.stringify(insight)])

  return (
    <Container>
      {
        (!isInsightsLoading && !!insights?.length) && (
          <>
            <Overview
              data={insights}
              config={{ clientFilterKey: "client", costCenterFilterKey: "costCenter", priorityFilterKey: "priority" }}
              onFilterChange={handleFilterChange}
            />
            <Header>
              <FiltersContainer>
                <AdvancedFilters
                  filters={advancedFilterOptions}
                  className="PredictiveAnalyticsFilters"
                  disabled={false}
                  value={advancedFilters}
                  fetchSuggestionsFromParent={false}
                  onChange={(filters) => {
                    setAdvancedFilters(filters)
                    setInsightFromOverview(null)
                  }}
                />
                <RightContainer>
                  <Dropdown
                    idKey="display"
                    valueKey="display"
                    options={[
                      { key: "client", display: "Client", },
                      { key: "costCenter", display: "Cost center", }
                    ]}
                    selected={selectedView}
                    onChange={handleViewSelection}
                    customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                    displayFormatter={(value) => <div style={{ display: "flex", alignItems: "center", gap: "4px", background: "#E8EAF6", padding: "4px 8px", borderRadius: "12px", color: "#303F9F" }}>View by : {value}</div>}
                    dropdownButtonStyle={{
                      background: "#E8EAF6",
                      color: "#303F9F",
                      padding: "4px 8px",
                      fontSize: "14px",
                    }}
                  />
                  <Switch
                    value={sortOnPriority}
                    label="Sort on priority"
                    onChange={() => setSortOnPriority(!sortOnPriority)}
                  />
                </RightContainer>
              </FiltersContainer>
              {
                !!tabs?.length && (
                  <TabsRow>
                    {
                      tabs.map(tab => (
                        <Tab
                          key={tab.key}
                          selected={selectedTab === tab.key}
                          onClick={() => setSelectedTab(tab.key)}
                        >
                          {INSIGHT_TAG_MAP[tab.label]?.label || tab.label}
                          {` (${tab.count})`}
                        </Tab>
                      ))
                    }
                  </TabsRow>
                )
              }
            </Header>
          </>
        )
      }
      <Body>
        {
          !!insightsByTab?.length && (
            <CardList>
              {
                insightsByTab.map((insight) => (
                  <Card key={insight?.Title} onClick={() => onDetailedInsights(insight)}>
                    <CardIcon bgColor={INSIGHT_TAG_MAP[JSON.parse(insight.Tags)[0]]?.bgColor}>
                      <Icon name={INSIGHT_TAG_MAP[JSON.parse(insight.Tags)[0]]?.icon || ICON_MAP[JSON.parse(insight.Tags)[0]]} />
                    </CardIcon>
                    <CardContent>
                      <CardTitle>{insight.Title}</CardTitle>
                      <CardDescription>{insight.Description}</CardDescription>
                      <InfoContainer>
                        {/* <CardDescription style={{ color: "#718096", fontSize: "12px" }}>{format(new Date(insight["Created Date"]), "PP")}</CardDescription> */}
                        {
                          JSON.parse(insight.Tags).map((tag) => (
                            <CardTag
                              key={tag}
                              bgColor="#E2E8F0"
                              color="#3D4759"
                            >{INSIGHT_TAG_MAP[tag]?.label || tag}</CardTag>
                          ))
                        }
                      </InfoContainer>
                    </CardContent>
                    <RightContainer>
                      <CardTag
                        bgColor={PRIORITY_COLOR_MAP[insight.Priority]?.bgColor}
                        color={PRIORITY_COLOR_MAP[insight.Priority]?.color}
                      >{PRIORITY_COLOR_MAP[insight.Priority]?.label || insight.Priority}</CardTag>
                      <Icon name="arrow-right" style={{ alignSelf: "flex-start" }} />
                    </RightContainer>
                  </Card>
                ))
              }
            </CardList>
          )
        }
        {
          isInsightsLoading && (
            <EmptyContainer>
              <Loader size="medium" />
            </EmptyContainer>
          )
        }
        {
          !isInsightsLoading && !filteredInsights?.length && (
            <EmptyContainer>
              <WidgetEmptyState />
            </EmptyContainer>
          )
        }
      </Body>
    </Container >
  );
};

export default InsightsRecommendations;
