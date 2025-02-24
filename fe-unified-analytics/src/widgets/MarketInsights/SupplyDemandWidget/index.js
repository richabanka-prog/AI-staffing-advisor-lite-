import React, { useMemo, useState } from "react";

import {
  SupplyDemandWidgetContainer,
  Header,
  ContentContainer,
  StatsContainer,
  ChartContainer,
  Label,
} from "./styles";

import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";
import Tab from "../../../components/common/Tab";
import EmptyText from "../../../components/common/EmptyText";
import Stat from "./Stat";

import { constructChartOptions } from "./helpers";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const TAB_OPTIONS = [{ name: "Supply & Demand" }, { name: "Chart" }];

const SupplyDemandWidget = ({ data, config, uiConfig }) => {
  const [isRatioChecked, toggleRatio] = useState(false);
  const [selectedTab, setSelectedTab] = useState(TAB_OPTIONS?.[0]?.name);

  const tabViewRequired = uiConfig?.width < DEVICE_SIZES_PX.MOBILE;

  const chartOptions = useMemo(() => {
    return constructChartOptions(data, config, isRatioChecked);
  }, [data, config, isRatioChecked]);

  const currentMonthDemand =
    data?.length ?
      Math.floor(data.at(-1)[config?.demandTargetKey]?.[config?.demandValueKey]) : 0;
  const currentMonthSupply =
    data?.length ?
      Math.floor(data.at(-1)[config?.supplyTargetKey]?.[config?.supplyValueKey]) : 0;

  const previousMonthDemand =
    data?.length > 1 ?
      Math.floor(data.at(-2)[config?.demandTargetKey]?.[config?.demandValueKey]) : 0;
  const previousMonthSupply =
    data?.length > 1 ?
      Math.floor(data.at(-2)[config?.supplyTargetKey]?.[config?.supplyValueKey]) : 0;


  const getDescription = (previousMonthValue, currentMonthValue) => {
    if (previousMonthValue === 0) {
      return "No data available";
    }

    const change =
      ((currentMonthValue - previousMonthValue) / previousMonthValue) * 100;

    const percentage = Math.abs(change).toFixed(2);

    if (change === 0) {
      return `No change from last month`;
    }

    if (change > 0) {
      return `${percentage}% up from last month`;
    }

    return `${percentage}% down from last month`;
  };

  const getDiffIcon = (previousMonthValue, currentmonthValue) => {
    if (previousMonthValue === 0) {
      return null;
    }

    if (currentmonthValue === previousMonthValue) {
      return null;
    }

    if (currentmonthValue > previousMonthValue) {
      return "greenUp";
    }

    if (currentmonthValue < previousMonthValue) {
      return "redDown";
    }
  };

  return (
    <SupplyDemandWidgetContainer screenWidth={uiConfig?.width}>
      <Header>
        {config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {tabViewRequired && !!data?.length && (
        <Tab
          options={TAB_OPTIONS}
          displayKey="name"
          selected={selectedTab}
          onTabChange={setSelectedTab}
          tabOptionStyle={{ padding: "0 1.2rem" }}
        />
      )}
      {!!data?.length ? (
        <ContentContainer style={{ height: "100%" }}>
          {(!tabViewRequired || selectedTab === TAB_OPTIONS?.[0].name) && (
            <StatsContainer>
              <Stat
                icon="demand"
                title="Supply"
                count={currentMonthSupply}
                label="Profiles"
                diffIcon={getDiffIcon(previousMonthSupply, currentMonthSupply)}
                description={getDescription(
                  previousMonthSupply,
                  currentMonthSupply
                )}
              />
              <Stat
                icon="peopleGroup"
                title="Demand"
                count={currentMonthDemand}
                label="Job postings"
                diffIcon={getDiffIcon(previousMonthDemand, currentMonthDemand)}
                bgColor="#64B5F6"
                description={getDescription(
                  previousMonthDemand,
                  currentMonthDemand
                )}
              />
            </StatsContainer>
          )}
          {(!tabViewRequired || selectedTab === TAB_OPTIONS?.[1].name) && (
            <ChartContainer>
              {!!config?.plotRatio && !!chartOptions && !!data?.length && (
                <Label>
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      toggleRatio(e.target.checked);
                      onTrackMixPanelEvent("Market Insights Widget Action", {
                        "Screen name": config?.screenName || "Market Insights",
                        Action: e.target.checked ? "Selected" : "Unselected",
                      });
                    }}
                  />
                  Plot Supply/Demand ratio
                </Label>
              )}
              {!!chartOptions && <Chart options={chartOptions} />}
            </ChartContainer>
          )}
        </ContentContainer>
      ) : (
        <EmptyText
          text="No supply & demand data available"
          style={{
            color: "var(--Plain-Gray-400, #9FA6B2)",
            textAlign: "center",
            fontSize: "0.9rem",
            fontWeight: 500,
            position: "absolute",
            top: "50%",
            width: "-webkit-fill-available",
          }}
        />
      )}
    </SupplyDemandWidgetContainer>
  );
};

export default SupplyDemandWidget;
