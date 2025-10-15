import React, { useMemo } from "react";

import {
  Body,
  BottomStatsContainer,
  ChartContainer,
  HeaderContainer,
  LineChartWidgetContainer,
  LiveIcon,
  StatItem,
  StatLabel,
  StatValue,
  TotalDiff,
  TotalLabel,
  TotalStatContainer,
  TotalValue
} from "./styles";

import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";


import { constructChart, getBottomStats, getTotalStat } from "./helpers";
import Icon from "../../../components/common/Icon";

const LineChartWidget = ({ data, config, }) => {
  const chartOptions = useMemo(() => {
    return constructChart(data, config);
  }, [data, config]);

  const totalStat = useMemo(() => {
    return getTotalStat(data, config);
  }, [data, config]);

  const bottomStats = useMemo(() => {
    return getBottomStats(data, config);
  }, [data, config]);

  const getDiffIcon = (value) => {
    if (value > 0) return "greenUp";
    if (value < 0) return "redDown";
    return null;
  };

  return (
    <LineChartWidgetContainer>
      <HeaderContainer>
        {
          config?.showTitle && <Title text={config?.title || ""} />
        }
      </HeaderContainer>
      <Body>
      {config?.showTotalStat && totalStat && (
          <TotalStatContainer>
            <TotalValue>{totalStat.value}</TotalValue>
            <TotalLabel>{totalStat.label}</TotalLabel>
            {totalStat.diff && (
              <TotalDiff>
                {getDiffIcon(totalStat.diffValue) && (
                  <Icon 
                    name={getDiffIcon(totalStat.diffValue)} 
                    width="12" 
                    height="12" 
                  />
                )}
                {totalStat.diff}
              </TotalDiff>
            )}
          </TotalStatContainer>
        )}
         {(!!data?.length && !!chartOptions) && (
          <ChartContainer>
            <Chart options={chartOptions} />
          </ChartContainer>
        )}
        {config?.showBottomStats && bottomStats?.length > 0 && (
          <BottomStatsContainer>
            {!!bottomStats?.length && bottomStats?.map((stat, index) => (
              <StatItem key={index}>
                <StatLabel>
                  <LiveIcon/>
                  {stat.label}
                </StatLabel>
                <StatValue>{stat.value}</StatValue>
              </StatItem>
            ))}
          </BottomStatsContainer>
        )}
        {
          !chartOptions && <WidgetEmptyState />
        }
      </Body>
    </LineChartWidgetContainer>
  );
};

export default LineChartWidget;
