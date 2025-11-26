import React, { useMemo, useState } from "react";

import {
  Body,
  BottomStatsContainer,
  ChartContainer,
  FiltersContainer,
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
import Dropdown from "../../../components/common/Dropdown";

const LineChartWidget = ({ data, config, uiConfig }) => {
  const [selectedFilter, setSelectedFilter] = useState(config?.filters?.[0] || null);
  const [selectedDayFilter, setSelectedDayFilter] = useState(config?.dayFilters?.[0] || null);

  const handleFilterChange = (option) => {
    setSelectedFilter(option);
  }

  const handleDayFilterChange = (option) => {
    setSelectedDayFilter(option);
  }

  const chartOptions = useMemo(() => {
    return constructChart(data, config, selectedFilter, uiConfig);
  }, [data, config, selectedFilter]);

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
        <FiltersContainer>
        {
          config?.showFilters && config?.filters?.length > 0 && (
            <Dropdown
              idKey="key"
              valueKey="key"
              options={config.filters}
              selected={selectedFilter}
              onChange={handleFilterChange}
            />
          )
        }
        {
          config?.showDayFilters && (
            <Dropdown
              idKey="key"
              valueKey="key"
              options={config.dayFilters}
              selected={selectedDayFilter}
              onChange={handleDayFilterChange}
            />
          )
        }
        </FiltersContainer>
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
