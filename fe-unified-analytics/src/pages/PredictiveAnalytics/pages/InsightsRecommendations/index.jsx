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
  TopHeader,
  TangibleHeader,
  TangibleTitle,
  CardWrapper,
  ImmediateTag
} from './styles';

import Icon from '../../../../components/common/Icon';
import Title from '../../../../components/common/Title';
import Switch from '../../../../components/common/Switch';
import Dropdown from '../../../../components/common/Dropdown';
import AdvancedFilters from '../../components/AdvancedFilters';
import Loader from '../../../../components/common/Loader';
import { Box, Divider } from "@mui/material"
// import WidgetEmptyState from '../../../../components/common/WidgetEmptyState';
import Overview from './widgets/Overview';

import { buildInsightsPayload, getAdvancedFilterOptions, filterInsights, buildSuggestionsPayload } from "./helpers";
import { INSIGHT_TAG_MAP, PRIORITY_COLOR_MAP } from '../../constants';
import { useGlobalFiltersStore } from '../../../../stores/global';
import { useFetchInsightsAndRecommendations, useFetchPredictiveAnalyticsSuggestions } from '../../../../api/predictiveAnalytics';
import Mixpanel from '../../../../services/MixPanel';
import EmptyStateWithSVG from '../../components/EmptyStateWithSVG';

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
  onDetailedInsights,
  selectedView,
  onSelectedViewChange,
  onAdvancedFiltersChange,
  advancedFilters
}) => {
  const {
    globalFilters,
  } = useGlobalFiltersStore(
    useShallow((state) => ({
      globalFilters: state.globalFilters,
    }))
  );

  const [selectedTab, setSelectedTab] = useState('All');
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
    return getAdvancedFilterOptions(suggestions, insights, advancedFilters)
  }, [suggestions, insights, advancedFilters])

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
    onSelectedViewChange(option);
    setInsightFromOverview(null);
  };

  const handleFilterChange = useCallback((filters) => {
    const view = selectedView.key
    let newView = view

    if (view === "client" && filters.costCenter) {
      onSelectedViewChange({ key: "costCenter", display: "Cost center" })
      newView = "costCenter"
    } else if (view === "costCenter" && filters.client) {
      onSelectedViewChange({ key: "client", display: "Client" })
      newView = "client"
    }

    const updatedAdvancedFilterOptions = getAdvancedFilterOptions(suggestions, insights, advancedFilters)

    onAdvancedFiltersChange([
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
  }, [selectedView, suggestions, insights, advancedFilters])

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
    if (insights?.length) {
      onSelectedViewChange(sv => !sv ? { key: "client", display: "Client" } : sv)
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
            onAdvancedFiltersChange(filters)
            setInsightFromOverview(null)
          }}
        />
      </TopHeader>
      <Body>
        {
          (!isInsightsLoading && !!insights?.length) && (
            <>
              {/* <Overview
                data={insights}
                config={{ clientFilterKey: "client", costCenterFilterKey: "costCenter", priorityFilterKey: "priority" }}
                filters={advancedFilters}
                onFilterChange={handleFilterChange}
              /> */}
              <Header>
                <FiltersContainer>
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
                  <RightContainer>
                    {/* <Dropdown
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
                    /> */}
                    <Switch
                      value={sortOnPriority}
                      label="Sort by priority"
                      onChange={() => setSortOnPriority(!sortOnPriority)}
                    />
                  </RightContainer>
                </FiltersContainer>
              </Header>
            </>
          )
        }
        {
          !!insightsByTab?.length && (
            <CardList>
              {
                insightsByTab.map((insight) => {
                  const recommendations = JSON.parse(insight?.Recommendations || "[]")
                  const isTangible = recommendations?.actions?.some(recommendation => recommendation.action_type === "Tangible")
                  return (
                    <Card
                      key={insight?.Title}
                      onClick={() => onDetailedInsights(insight)}
                      isTangible={isTangible}
                    >
                      {/* {
                        isTangible && (
                          <TangibleHeader>
                            <Icon name="lightning" />
                            <TangibleTitle>Immediate fix</TangibleTitle>
                          </TangibleHeader>
                        )
                      } */}
                      <CardWrapper>
                        {/* <CardIcon bgColor={INSIGHT_TAG_MAP[JSON.parse(insight.Tags)[0]]?.bgColor}>
                          <Icon name={INSIGHT_TAG_MAP[JSON.parse(insight.Tags)[0]]?.icon || ICON_MAP[JSON.parse(insight.Tags)[0]]} />
                        </CardIcon> */}
                        <CardContent>
                          <Box sx={{display: "flex", flexDirection: "row", gap: "16px"}}>
                          <Box sx={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                          <CardTitle>{insight.Title}</CardTitle>
                          {/* <CardDescription>{insight.Description}</CardDescription> */}
                         </Box>
                         <Box sx={{ display: "flex", flexDirection: "row", gap: "4px" }}>
                         <CardTag
                            bgColor={PRIORITY_COLOR_MAP[insight.Priority]?.bgColor}
                            color={PRIORITY_COLOR_MAP[insight.Priority]?.color}
                          >{PRIORITY_COLOR_MAP[insight.Priority]?.label || insight.Priority}</CardTag>
                          {
                              isTangible && (
                                <ImmediateTag>
                                  <Icon name="lightning" height={12} width={12} />
                                  Immediate fix
                                  {/* <TangibleTitle></TangibleTitle> */}
                                </ImmediateTag>
                              )
                            }
                            </Box>
                          </Box>
                          <Divider sx={{ borderStyle :"dashed"}}/>
                          <InfoContainer>
                            <CardDescription style={{ color: "#718096", fontSize: "12px", whiteSpace: "nowrap" }}>{format(new Date(insight["Insight Date"]), "PP")}</CardDescription>
                            {
                              // TO : DO add this when key changes for tags and focus areas ask @shalini 
                              JSON.parse(insight.Tags)[0]?.map((tag) => (
                                <CardTag
                                  key={tag}
                                  bgColor="#E2E8F0"
                                  color="#3D4759"
                                >{INSIGHT_TAG_MAP[tag]?.label || tag}</CardTag>
                              ))
                            }
                            {
                              JSON.parse(insight.Tags).slice(1)?.map((tag) => (
                                <CardTag
                                  key={tag}
                                  bgColor="#fff"
                                  color="#3D4759"
                                >{INSIGHT_TAG_MAP[tag]?.label || tag}</CardTag>
                              ))
                            }
                            
                          </InfoContainer>
                        </CardContent>
                          
                          <Icon name="arrow-right" style={{ alignSelf: "flex-start" }} />
                      </CardWrapper>
                    </Card>
                  )
                })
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
              <EmptyStateWithSVG />
            </EmptyContainer>
          )
        }
      </Body>
    </Container >
  );
};

export default InsightsRecommendations;
