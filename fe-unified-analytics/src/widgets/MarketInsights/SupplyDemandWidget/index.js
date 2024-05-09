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

import Stat from "./Stat";
import { constructChartOptions } from "./helpers";
import EmptyText from "../../../components/common/EmptyText";

const SupplyDemandWidget = ({ data, config, uiConfig }) => {
  const [isRatioChecked, toggleRatio] = useState(false);

  const chartOptions = useMemo(() => {
    return constructChartOptions(data, config, isRatioChecked);
  }, [data, config, isRatioChecked]);

  const currentMonthDemand =
    data?.length &&
    Math.floor(data.at(-1)[config?.demandTargetKey]?.[config?.demandValueKey]);
  const currentMonthSupply =
    data?.length &&
    Math.floor(data.at(-1)[config?.supplyTargetKey]?.[config?.supplyValueKey]);

  const previousMonthDemand =
    data?.length > 1 &&
    Math.floor(data.at(-2)[config?.demandTargetKey]?.[config?.demandValueKey]);
  const previousMonthSupply =
    data?.length > 1 &&
    Math.floor(data.at(-2)[config?.supplyTargetKey]?.[config?.supplyValueKey]);

  const getDescription = (previousMonthValue, currentMonthValue) => {
    const change =
      ((currentMonthValue - previousMonthValue) / previousMonthValue) * 100;

    const percentage = change.toFixed(2);

    if (change === 0) {
      return `No change from last month`;
    }

    if (change > 0) {
      return `${percentage}% up from last month`;
    }

    return `${percentage}% down from last month`;
  };

  const getDiffIcon = (previousMonthValue, currentmonthValue) => {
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
      {!!data?.length ? (
        <ContentContainer>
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
          <ChartContainer>
            {!!config?.plotRatio && !!chartOptions && !!data?.length && (
              <Label>
                <input
                  type="checkbox"
                  onChange={(e) => {
                    toggleRatio(e.target.checked);
                  }}
                />
                Plot Supply/Demand ratio
              </Label>
            )}
            {!!chartOptions && <Chart options={chartOptions} />}
          </ChartContainer>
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
