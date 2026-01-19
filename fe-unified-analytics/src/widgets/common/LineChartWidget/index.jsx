import React, { useEffect, useMemo, useState } from "react";

import {
  Body,
  ChartContainer,
  FiltersContainer,
  HeaderContainer,
  LineChartWidgetContainer,
} from "./styles";

import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";


import { constructChart } from "./helpers";
import Dropdown from "../../../components/common/Dropdown";

const LineChartWidget = ({ data, config , filters, uiConfig , onFilterChange, onDownload }) => {
  const [selectedFilter, setSelectedFilter] = useState(config?.filters?.[0] || null);
  const [selectedDayFilter, setSelectedDayFilter] = useState(config?.dayFilters?.[0] || null);

  const handleFilterChange = (option) => {
    setSelectedFilter(option);
  }

  const handleDayFilterChange = (option) => {
    onFilterChange({
      field: config?.filterTargets[0]?.globalKey,
      value: option.key,
    })
  }

  const chartOptions = useMemo(() => {
    return constructChart(data, config, selectedFilter, uiConfig, selectedDayFilter, filters);
  }, [data, config, selectedFilter, uiConfig, selectedDayFilter, filters]);

  useEffect(() => {
    if (!!config?.filterTargets && !!filters?.timeFilter) {
      setSelectedDayFilter(config?.["dayFilters"]?.find(item => item.key === filters.timeFilter))
    }
  }, [config?.filterTargets, filters?.timeFilter])

  return (
    <LineChartWidgetContainer>
      <HeaderContainer>
        {
          config?.showTitle && <Title text={config?.title || ""} styles={{whiteSpace: "nowrap"}}/>
        }
        <FiltersContainer style={{ justifyContent: config?.showFilters && config?.showDayFilters ? "space-between" : "flex-end" }}>
        {
          config?.showFilters && config?.filters?.length > 0 && (
            <Dropdown
              idKey="key"
              valueKey="label"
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
              valueKey="label"
              options={config.dayFilters}
              selected={selectedDayFilter}
              onChange={handleDayFilterChange}
            />
          )
        }
        </FiltersContainer>
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </HeaderContainer>
      <Body>
         {(!!data?.length && !!chartOptions) && (
          <ChartContainer>
            <Chart options={chartOptions} />
          </ChartContainer>
        )}
        {
          !chartOptions && <WidgetEmptyState />
        }
      </Body>
    </LineChartWidgetContainer>
  );
};

export default LineChartWidget;
