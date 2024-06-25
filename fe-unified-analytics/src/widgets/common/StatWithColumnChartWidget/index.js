import React, { useEffect, useMemo, useState } from "react";

import {
  StatWithColumnChartWidgetContainer,
  Header,
  ContentContainer,
  StatsContainer,
  StatValue,
  StatLabel,
  StatDescriptionContainer,
  StatDescriptionText,
  ChartContainer,
  EmptyContainer
} from "./styles";

import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import Icon from "../../../components/common/Icon";
import EmptyText from "../../../components/common/EmptyText";

import { constructChart, getStats, parseOptions } from "./helpers";

const StatWithColumnChartWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onTriggerLocalFilter
}) => {
  const [selections, setSelections] = useState(null);

  const stats = getStats(data, config, selections?.[config?.statTargetFilter])

  const filterOptions = useMemo(() => {
    if (!!config?.filters?.length && !!filters) {
      const options = config.filters.reduce((acc, item) => {
        let opt = []
        if (!!item?.getOptionsFromFilters) {
          opt = parseOptions(filters[item.optionsTargetKey], item)
        } else if (item?.options?.length) {
          opt = item.options
        }
        return {
          ...acc,
          [item.name]: opt
        }
      }, {})
      return options
    }
    return {}
  }, [config, filters])

  const chartOptions = useMemo(() => {
    return constructChart(data, config, selections?.[config?.statTargetFilter], uiConfig);
  }, [data, config, uiConfig, selections]);

  const handleFilterChange = (opt, filter) => {
    if (!filter?.isTrigger) {
      setSelections({ ...selections, [filter?.name]: opt });
    } else if (!!onTriggerLocalFilter) {
      onTriggerLocalFilter({
        field: filter?.updateKey,
        value: opt[filter.optionIdKey],
      });
    }
  }

  useEffect(() => {
    if (!!config) {
      if (!!config?.filters?.length && !!Object.keys(filterOptions)?.length) {
        const triggerFilters = config.filters.filter(item => !!item?.isTrigger)
        const selections = triggerFilters.reduce((acc, item) => {
          const selection = filterOptions[item.name]?.find(opt => opt.key === filters?.[item.name]) || filterOptions[item.name][0]
          return {
            ...acc,
            [item.name]: selection || null
          }
        }, {})
        setSelections(selections)
      }
    }
  }, [config, filters, filterOptions]);

  return (
    <StatWithColumnChartWidgetContainer screenWidth={uiConfig?.width}>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {!!config?.optionSelection && (
          !!config?.filters?.length && config.filters.map(item => (
            <Dropdown
              key={item.name}
              options={filterOptions?.[item.name] || []}
              idKey={item?.optionIdKey || "name"}
              valueKey={item?.optionValueKey || "name"}
              selected={selections?.[item?.name]}
              onChange={(opt) => handleFilterChange(opt, item)}
              customOptionsContainerStyle={{ width: "100%" }}
            />
          ))
        )}
      </Header>
      <ContentContainer screenWidth={uiConfig?.width}>
        <StatsContainer>
          <StatValue>{stats?.value}</StatValue>
          <StatLabel>{stats?.title}</StatLabel>
          <StatDescriptionContainer>
            {
              stats?.description?.icon && (
                <Icon name={stats?.description?.icon} />
              )
            }
            <StatDescriptionText>{stats?.description?.text}</StatDescriptionText>
          </StatDescriptionContainer>
        </StatsContainer>
        <ChartContainer>
          <Chart options={chartOptions} />
        </ChartContainer>
        {
          !data?.length && (
            <EmptyContainer>
              <EmptyText text="No data available" />
            </EmptyContainer>
          )
        }
      </ContentContainer>
    </StatWithColumnChartWidgetContainer>
  );
};

export default StatWithColumnChartWidget;
