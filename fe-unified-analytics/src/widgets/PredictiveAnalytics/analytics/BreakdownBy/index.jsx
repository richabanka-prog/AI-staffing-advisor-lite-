import React, { useState, useMemo, useEffect } from "react";

import {
  BreakdownByContainer,
  Header,
  Body,
  ChartContainer,
  ChartInfoContainer,
  TableContainer,
} from "./styles";

import Title from "../../../../components/common/Title";
import Dropdown from "../../../../components/common/Dropdown";
import Table from "./Table";
import Chart from "../../../../components/common/Chart";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";
import SearchBox from "../../../../components/common/SearchBox";

import { constructChart } from "./helpers";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const BreakdownBy = ({ data, config, filters, onFilterChange, hideSearch = false }) => {
  const [selectedDimension, setSelectedDimension] = useState(null);
  const [selectedMetric, setSelectedMetric] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);
  const [searchText, setSearchText] = useState("");

  const chartOptions = useMemo(() => {
    if (!selectedDimension || !selectedMetric || !data?.length || !config || !selectedRow)
      return null;
    return constructChart({
      data,
      config,
      dimension: selectedDimension,
      metric: selectedMetric,
      entity: selectedRow,
    });
  }, [
    JSON.stringify(data),
    JSON.stringify(config),
    JSON.stringify(selectedDimension),
    JSON.stringify(selectedMetric),
    JSON.stringify(selectedRow),
  ]);

  const handleFilterChange = ({ option, type }) => {
    if (type === "dimension") {
      onFilterChange({
        field: config.dimensionUpdateKey,
        value: option.key,
      });
    } else if (type === "metric") {
      onFilterChange({
        field: config.metricUpdateKey,
        value: option.key,
      });
    }
  };

  useEffect(() => {
    if (!!selectedDimension) {
      const categories = [...new Set(data.map((item) => item[selectedDimension?.column]))].filter(
        Boolean
      );
      const sortedCategories = categories
        .map((category) => {
          const categoryData = data.filter((item) => item[selectedDimension?.column] === category);
          const totalJobs = categoryData.reduce(
            (acc, item) => acc + parseFloat(item[config.jobsKey]),
            0
          );
          const totalMetricValue = categoryData.reduce((acc, item) => {
            const jobs = item[config.jobsKey];
            const metricValue = parseFloat(item[selectedMetric?.column]);
            return acc + metricValue * jobs;
          }, 0);
          const metricValue = totalJobs > 0 ? totalMetricValue / totalJobs : 0;
          return {
            title: category,
            rawValue: isNaN(metricValue) ? 0 : metricValue,
          };
        })
        .sort((a, b) => b.rawValue - a.rawValue);
      setSelectedRow(sortedCategories?.[0]?.title || "");
    }
  }, [selectedDimension?.column, data, config, selectedMetric?.column]);

  useEffect(() => {
    if (!!filters?.dimension) {
      if (config?.dimensionOptions?.length) {
        const option = config?.dimensionOptions?.find((o) => o.key === filters?.dimension);
        setSelectedDimension(option || null);
      }
    }
    if (!!filters?.metric) {
      if (config?.metricOptions?.length) {
        const option = config?.metricOptions?.find((o) => o.key === filters?.metric);
        setSelectedMetric(option || null);
      }
    }
  }, [JSON.stringify(filters), JSON.stringify(config)]);

  return (
    <BreakdownByContainer isEmpty={!data?.length || !chartOptions}>
      <Header>
        <Title text={config?.title || ""} />
        {!!config?.dimensionOptions?.length && (
          <Dropdown
            idKey="display"
            valueKey="display"
            options={config?.dimensionOptions || []}
            selected={selectedDimension}
            onChange={(option) => handleFilterChange({ option, type: "dimension" })}
            customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
          />
        )}
        {!!config?.metricOptions?.length && (
          <Dropdown
            idKey="display"
            valueKey="display"
            options={config?.metricOptions || []}
            selected={selectedMetric}
            onChange={(option) => handleFilterChange({ option, type: "metric" })}
            customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
          />
        )}
      </Header>
      <Body>
        {!!data?.length && selectedDimension && selectedMetric && (
          <TableContainer>
            {!hideSearch && (
              <SearchBox
                placeholder={selectedDimension?.placeholder}
                value={searchText}
                autoFocus={false}
                onChange={setSearchText}
              />
            )}
            <Table
              data={data}
              config={config}
              metric={selectedMetric}
              dimension={selectedDimension}
              selectedRow={selectedRow}
              searchText={searchText}
              onRowSelect={setSelectedRow}
            />
          </TableContainer>
        )}
        {!!chartOptions && (
          <ChartInfoContainer>
            <span style={{ alignSelf: "center" }}>
              Showing data for {selectedDimension?.display} :{" "}
              <strong style={{ textTransform: "capitalize" }}>
                {selectedRow.toLocaleLowerCase().charAt(0).toUpperCase() +
                  selectedRow.toLocaleLowerCase().slice(1)}
              </strong>
            </span>
            <ChartContainer>
              <Chart options={chartOptions} />
            </ChartContainer>
          </ChartInfoContainer>
        )}
        {!data?.length && <EmptyStateWithSVG />}
      </Body>
    </BreakdownByContainer>
  );
};

export default BreakdownBy;
