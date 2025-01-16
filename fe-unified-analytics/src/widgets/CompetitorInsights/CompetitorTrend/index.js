import React, { useState, useEffect } from "react";

import {
  CompetitorTrendWidgetContainer,
  Header,
  ContentContainer,
  ToggleContainer,
  ToggleText,
} from "./styles.js";

import Tab from "../../../components/common/Tab";
import Icon from "../../../components/common/Icon/";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import RecruitementSpend from "./RecruitementSpend";
import MarketShare from "./MarketShare";
import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";

import { CHART_TYPES } from "./helpers.js";

const TAB_OPTIONS = [{ name: "Recruitment spend" }, { name: "Market Share" }, { name: "Salary" }];

const CompetitorTrendWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onTriggerLocalFilter
}) => {
  const [selectedTab, setSelectedTab] = useState(TAB_OPTIONS[0].name)
  const [chartType, setChartType] = useState(CHART_TYPES[0])

  const onTabChange = (opt) => {
    if (!!onTriggerLocalFilter) {
      const tab = config.filterTargets.find(item => item.name === "tab")
      onTriggerLocalFilter({
        field: tab.updateKey,
        value: opt.name
      })
    }
  }

  useEffect(() => {
    if (!!filters?.tab) {
      const tab = TAB_OPTIONS.find(item => item.name.toLocaleLowerCase() === filters.tab.toLocaleLowerCase())
      setSelectedTab(tab.name)
    }
  }, [filters])

  const toggleText = `View ${(chartType === CHART_TYPES[0] ? CHART_TYPES[1] : CHART_TYPES[0])?.toLocaleLowerCase()}`

  return (
    <CompetitorTrendWidgetContainer
      isEmpty={!data?.length}
      screenWidth={uiConfig?.width}
    >
      <Header screenWidth={uiConfig?.width}>
        <Title text={config?.title || ""} />
        <Tab
          options={TAB_OPTIONS}
          displayKey="name"
          selected={selectedTab}
          onTabChange={onTabChange}
        />
        <ToggleContainer onClick={() => {
          setChartType(chartType === CHART_TYPES[0] ? CHART_TYPES[1] : CHART_TYPES[0])
        }}>
          <Icon name={chartType === CHART_TYPES[0] ? "trend-up-black" : "bar-chart"} />
          <ToggleText>{toggleText}</ToggleText>
        </ToggleContainer>
      </Header>
      {
        !!data?.length && (
          <ContentContainer screenWidth={uiConfig?.width}>
            <Dropdown
              options={TAB_OPTIONS}
              idKey={"name"}
              valueKey={"name"}
              selected={{ name: selectedTab }}
              onChange={(opt) => setSelectedTab(opt.name)}
              customOptionsContainerStyle={{ width: "100%", zIndex: 5 }}
            />
            {
              selectedTab === TAB_OPTIONS[0].name && (
                <RecruitementSpend
                  data={data}
                  config={config?.recruitmentSpend}
                  type={chartType}
                  uiConfig={uiConfig}
                />
              )
            }
            {
              selectedTab === TAB_OPTIONS[1].name && (
                <MarketShare
                  data={data}
                  config={config?.marketShare}
                  type={chartType}
                  uiConfig={uiConfig}
                />
              )
            }
            {
              selectedTab === TAB_OPTIONS[2].name && (
                <RecruitementSpend
                  data={data}
                  config={config?.salary}
                  showDescription={false}
                  type={chartType}
                  uiConfig={uiConfig}
                />
              )
            }
          </ContentContainer>
        )
      }
      {
        !data?.length && (
          <WidgetEmptyState />
        )
      }
    </CompetitorTrendWidgetContainer>
  );
};

export default CompetitorTrendWidget;
