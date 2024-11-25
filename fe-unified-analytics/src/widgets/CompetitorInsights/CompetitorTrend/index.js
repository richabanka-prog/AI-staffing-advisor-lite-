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
import RecruitementSpend from "./RecruitementSpend/index.js";
import { CLICK_APPLY_HIRE_CONFIG, CLICK_APPLY_HIRE_DATA } from "../../../configs/UnifiedView/ClickApplyHire.js";
import { VISITORS_COMING_FROM_CONFIG, VISITORS_COMING_FROM_DATA } from "../../../configs/CareerSite/VisitorsComingFrom.js";
import { CHART_TYPES } from "./helpers.js";
import Salary from "./Salary/index.js";

const TAB_OPTIONS = [{ name: "Recruitement spend" }, { name: "Market Share" }, { name: "Salary" }];

const CompetitorTrendWidget = ({
  data,
  config,
  uiConfig,
}) => {
  const [selectedTab, setSelectedTab] = useState(TAB_OPTIONS?.[0].name)
  const [chartType, setChartType] = useState(CHART_TYPES[0])

  const onTabChange = (opt) => {
    setSelectedTab(opt.name)
    setChartType(CHART_TYPES[0])
  }

  const toggleText = `View ${(chartType === CHART_TYPES[0] ? CHART_TYPES[1] : CHART_TYPES[0])?.toLocaleLowerCase()}`

  return (
    <CompetitorTrendWidgetContainer isEmpty={!data?.length}>
      <Header screenWidth={uiConfig?.width}>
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
            {
              selectedTab === TAB_OPTIONS[0].name && (
                <RecruitementSpend
                  data={CLICK_APPLY_HIRE_DATA}
                  config={CLICK_APPLY_HIRE_CONFIG}
                  type={chartType}
                />
              )
            }
            {
              selectedTab === TAB_OPTIONS[1].name && (
                <Salary
                  data={VISITORS_COMING_FROM_DATA}
                  config={VISITORS_COMING_FROM_CONFIG}
                  type={chartType}
                />
              )
            }
            {
              selectedTab === TAB_OPTIONS[2].name && (
                <RecruitementSpend
                  data={CLICK_APPLY_HIRE_DATA}
                  config={CLICK_APPLY_HIRE_CONFIG}
                  type={chartType}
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
