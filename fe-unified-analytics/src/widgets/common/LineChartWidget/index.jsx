import React, { useMemo, useState, useEffect } from "react";

import {
  LineChartWidgetContainer,
  Header,
  Body,
  ChartContainer,
  FiltersContainer,
  HeaderContainer,
  LineChartWidgetContainer,
} from "./styles";

import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";


import { constructChart, getOptionsFromFilters } from "./helpers";

const LineChartWidget = ({
  data,
  config,
  filters,
  onFilterChange
}) => {
  const [selection, setSelection] = useState(null);

  const chartOptions = useMemo(() => {
    return constructChart(data, config, selectedFilter, uiConfig, selectedDayFilter, filters);
  }, [data, config, selectedFilter, uiConfig, selectedDayFilter, filters]);

  useEffect(() => {
    if (!!config?.filterTargets && !!filters?.timeFilter) {
      setSelectedDayFilter(config?.["dayFilters"]?.find(item => item.key === filters.timeFilter))
    }
  }, [config?.filterTargets, filters?.timeFilter])

  const handleFilterChange = (opt, filter) => {
    if (filter?.type !== "trigger") {
      setSelection(opt);
    } else if (!!onFilterChange) {
      onFilterChange({
        field: filter?.updateKey,
        value: opt[filter.optionIdKey],
      });
    }
  };

  useEffect(() => {
    if (!!config && !!filters) {
      if (!!config?.filters?.length) {
        let newSelection = null;
        config.filters.forEach(filter => {
          if (filter?.type === "trigger") {
            const triggerFilterOptions = !!filter?.getOptionsFromFilters ? getOptionsFromFilters({ filters, filter }) : filter?.options
            const selected = triggerFilterOptions?.find(o => o?.key === filters[filter?.name])
            if (!!selected) {
              newSelection = { ...newSelection, [filter?.name]: selected }
            }
          }
        })
        setSelection(newSelection);
      }
    }
  }, [JSON.stringify(filters), JSON.stringify(config)])

  useEffect(() => {
    if (!!config) {
      const nonTriggerFilters = config?.filters?.filter(f => f?.type !== "trigger")
      nonTriggerFilters.forEach(f => {
        if (!selection?.[f?.name]) {
          setSelection(sf => ({ ...sf, [f?.name]: f?.options[0] }))
        }
      })
    }
  }, [JSON.stringify(config)])

  return (
    <LineChartWidgetContainer isEmpty={!data?.length || !chartOptions}>
      <Header>
        {
          config?.showTitle && <Title text={config?.title || ""} styles={{ whiteSpace: "nowrap" }} />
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
        {
          !!config?.filters?.length && config.filters.map((filter) => (
            <Dropdown
              key={filter?.name}
              options={filter?.options || getOptionsFromFilters({ filters, filter })}
              idKey={filter?.optionIdKey || "display"}
              valueKey={filter?.optionValueKey || "display"}
              selected={selection?.[filter?.name]}
              onChange={(opt) => handleFilterChange(opt, filter)}
            />
          ))
        }
      </Header>
      <Body>
        {
          (!!data?.length && !!chartOptions) && (
            <ChartContainer>
              <Chart options={chartOptions} />
            </ChartContainer>
          )
        }
        {
          !chartOptions && <WidgetEmptyState />
        }
      </Body>
    </LineChartWidgetContainer>
  );
};

export default LineChartWidget;
