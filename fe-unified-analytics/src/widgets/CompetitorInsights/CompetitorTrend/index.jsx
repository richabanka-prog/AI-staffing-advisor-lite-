import React, { useState, useEffect } from "react";

import {
  CompetitorTrendWidgetContainer,
  Header,
  DownloadContainer,
  Body,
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
import WidgetDownload from "../../../components/common/WidgetDownload";

import { CHART_TYPES, TAB_OPTIONS } from "./helpers.js";

const CompetitorTrendWidget = ({
  data,
  config,
  filters,
  onFilterChange,
  onDownload,
}) => {
  const [selectedTab, setSelectedTab] = useState(TAB_OPTIONS[0].name)
  const [chartType, setChartType] = useState(CHART_TYPES[0])

  const onTabChange = (opt) => {
    if (!!onFilterChange) {
      onFilterChange({
        field: config?.tabUpdateKey,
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
    >
      <Header>
        <Title text={config?.title || ""} />
        <Tab
          options={TAB_OPTIONS}
          displayKey="name"
          selected={selectedTab}
          onTabChange={onTabChange}
        />
        <DownloadContainer>
          <ToggleContainer onClick={() => {
            setChartType(chartType === CHART_TYPES[0] ? CHART_TYPES[1] : CHART_TYPES[0])
          }}>
            <Icon name={chartType === CHART_TYPES[0] ? "trend-up-black" : "bar-chart"} />
            <ToggleText>{toggleText}</ToggleText>
          </ToggleContainer>
          {
            (!!onDownload) && (
              <WidgetDownload onDownload={onDownload} />
            )
          }
        </DownloadContainer>
      </Header>
      <Body>
        {
          !!data?.length && (
            <>
              <Dropdown
                options={TAB_OPTIONS}
                idKey={"name"}
                valueKey={"name"}
                selected={{ name: selectedTab }}
                onChange={onTabChange}
                customOptionsContainerStyle={{ width: "100%", zIndex: 5 }}
              />
              {
                selectedTab === TAB_OPTIONS[0].name && (
                  <RecruitementSpend
                    data={data}
                    config={config?.recruitmentSpend}
                    description={TAB_OPTIONS[0].description}
                    type={chartType}
                  />
                )
              }
              {
                selectedTab === TAB_OPTIONS[1].name && (
                  <MarketShare
                    data={data}
                    config={config?.marketShare}
                    type={chartType}
                  />
                )
              }
              {
                selectedTab === TAB_OPTIONS[2].name && (
                  <RecruitementSpend
                    data={data}
                    config={config?.salary}
                    description={TAB_OPTIONS[2].description}
                    type={chartType}
                  />
                )
              }
            </>
          )
        }
        {
          !data?.length && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </CompetitorTrendWidgetContainer>
  );
};

export default CompetitorTrendWidget;
