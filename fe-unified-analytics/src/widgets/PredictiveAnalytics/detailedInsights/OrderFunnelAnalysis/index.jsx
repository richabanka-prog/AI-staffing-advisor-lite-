import React, { useMemo, useState } from "react";

import Chart from "../../../../components/common/Chart";
import Checkbox from "../../../../components/common/Checkbox";
import Icon from "../../../../components/common/Icon";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";

import {
  WrapperContainer,
  HeaderSection,
  HeaderLeft,
  HeaderTitle,
  HeaderRight,
  Body,
  StatsContainer,
  Stats,
  ValueContainer,
  Value,
  DropContainer,
  Drop,
  ChartContainer,
} from "./styles";

import { constructStats, constructChart } from "./helpers";

const OrderFunnelAnalysis = ({ data, config }) => {
  const [chartWidth, setChartWidth] = useState(0);
  const [showMissedEvents, setShowMissedEvents] = useState(false);

  const sortedData = useMemo(() => {
    if (!data?.length) return [];
    return [...data]
      .filter((row) => row["Funnel Stage"] !== "Withdrawn")
      .sort((a, b) => (a["Sort By"] ?? 0) - (b["Sort By"] ?? 0));
  }, [data]);

  const stats = useMemo(
    () =>
      sortedData?.length && config
        ? constructStats({ data: sortedData, config })
        : [],
    [sortedData, config],
  );

  const chartOptions = useMemo(
    () =>
      sortedData?.length && config
        ? constructChart({
            data: sortedData,
            config,
            onLoad: setChartWidth,
            showMissedEvents,
          })
        : null,
    [sortedData, config, showMissedEvents],
  );

  const statWidth = stats?.length ? chartWidth / stats.length : 0;

  const isEmpty = !sortedData?.length || !chartOptions;

  return (
    <WrapperContainer isEmpty={isEmpty}>
      <HeaderSection>
        <HeaderLeft>
          <HeaderTitle>Hiring funnel</HeaderTitle>
        </HeaderLeft>
        <HeaderRight>
          <Checkbox
            id="order-funnel-show-missed-events"
            label="Show missed events"
            checked={showMissedEvents}
            onChange={() => setShowMissedEvents((prev) => !prev)}
          />
        </HeaderRight>
      </HeaderSection>

      <Body>
        {stats?.length > 0 && (
          <StatsContainer
            style={{ width: chartWidth ? `${chartWidth}px` : "100%" }}
          >
            {stats.map((stat) => (
              <Stats
                key={stat.title}
                style={{ width: statWidth ? `${statWidth}px` : undefined }}
              >
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 500,
                    color: "#1A202C",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                  title={stat.title}
                >
                  {stat.title}
                </span>
                <ValueContainer>
                  <Value>{stat.value}</Value>
                  {stat.drop != null && (
                    <DropContainer>
                      <Icon name="redDown" />
                      <Drop>{stat.drop}</Drop>
                    </DropContainer>
                  )}
                </ValueContainer>
              </Stats>
            ))}
          </StatsContainer>
        )}

        {chartOptions && (
          <ChartContainer>
            <Chart options={chartOptions} />
          </ChartContainer>
        )}

        {!chartOptions && sortedData?.length === 0 && <EmptyStateWithSVG />}
      </Body>
    </WrapperContainer>
  );
};

export default OrderFunnelAnalysis;
