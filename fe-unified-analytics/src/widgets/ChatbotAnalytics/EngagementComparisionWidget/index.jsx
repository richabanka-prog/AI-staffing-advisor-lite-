import React, { useEffect, useMemo, useState } from "react";

import {
  EngagementComparisionWidgetContainer,
  HeaderContainer,
  Body,
  ChartsContainer,
  BarChartSection,
  LineChartSection,
  ChartTitle,
  ChartHeader,
  Header,
  ChartContainer,
} from "./styles";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import Chart from "../../../components/common/Chart";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";

import {
  constructBarChartOptions,
  constructLineChartOptions,
  getBarChartData,
  getLineChartData,
} from "./helpers";

const EngagementComparisionWidget = ({ config, data, filters, onFilterChange, onDownload }) => {
  const [selectedMetric, setSelectedMetric] = useState(config?.metrics?.[0] || null);
  const [selectedDayFilter, setSelectedDayFilter] = useState(config?.dayFilters?.[0] || null);

  const handleDayFilterChange = (option) => {
    onFilterChange({
      field: config?.filterTargets[0]?.globalKey,
      value: option.key,
    });
  };

  const barChartData = useMemo(() => {
    return getBarChartData({ data, config, selectedMetric });
  }, [data, config, selectedMetric]);

  const lineChartData = useMemo(() => {
    return getLineChartData({ data, config, selectedMetric });
  }, [data, config, selectedMetric]);

  const barChartOptions = useMemo(() => {
    return constructBarChartOptions({ data: barChartData, config, selectedMetric });
  }, [barChartData, config, selectedMetric]);

  const lineChartOptions = useMemo(() => {
    return constructLineChartOptions({
      data: lineChartData,
      config,
      selectedMetric,
      selectedDayFilter,
      filters,
    });
  }, [lineChartData, config, selectedMetric, selectedDayFilter, filters]);

  useEffect(() => {
    if (!!config?.filterTargets && !!filters?.timeFilter) {
      setSelectedDayFilter(config?.["dayFilters"]?.find((item) => item.key === filters.timeFilter));
    }
  }, [config?.filterTargets, filters?.timeFilter]);

  return (
    <EngagementComparisionWidgetContainer>
      <HeaderContainer>
        <Header>
          {config?.showTitle && <Title text={config?.title || ""} />}
          {config?.metrics?.length > 0 && (
            <Dropdown
              options={config.metrics}
              idKey="key"
              valueKey="label"
              selected={selectedMetric}
              onChange={setSelectedMetric}
              customOptionsContainerStyle={{ width: "100%" }}
            />
          )}
        </Header>
        {!!onDownload && <WidgetDownload onDownload={onDownload} />}
      </HeaderContainer>
      <Body>
        <ChartsContainer>
          <BarChartSection>
            <ChartHeader>
              <ChartTitle>{config?.barChartTitle || ""}</ChartTitle>
            </ChartHeader>
            <ChartContainer>
              {!!barChartData?.length && <Chart options={barChartOptions} />}
              {!barChartData?.length && <WidgetEmptyState />}
            </ChartContainer>
          </BarChartSection>
          <LineChartSection>
            <ChartHeader
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0px 24px",
              }}
            >
              <ChartTitle>{config?.lineChartTitle || ""}</ChartTitle>
              {config?.dayFilters?.length > 0 && (
                <Dropdown
                  options={config?.dayFilters || []}
                  idKey="key"
                  valueKey="label"
                  selected={selectedDayFilter}
                  onChange={handleDayFilterChange}
                  dropdownButtonStyle={{ padding: "6px 16px" }}
                />
              )}
            </ChartHeader>
            <ChartContainer>
              {!!lineChartData?.length && <Chart options={lineChartOptions} />}
              {!lineChartData?.length && <WidgetEmptyState />}
            </ChartContainer>
          </LineChartSection>
        </ChartsContainer>
      </Body>
    </EngagementComparisionWidgetContainer>
  );
};

export default EngagementComparisionWidget;
