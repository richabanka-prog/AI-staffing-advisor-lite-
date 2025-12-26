import { useEffect, useMemo, useState } from "react";

import {
  StatWithColumnChartWidgetContainer,
  Header,
  Body,
  StatsContainer,
  StatValue,
  StatLabel,
  StatDescriptionContainer,
  StatDescriptionText,
  ChartContainer,
  TitleContainer
} from "./styles";

import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import Icon from "../../../components/common/Icon";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { constructChart, getStats, parseOptions } from "./helpers";

const StatWithColumnChartWidget = ({
  data,
  config,
  filters,
  onFilterChange,
  onDownload
}) => {
  const [selections, setSelections] = useState(null);

  const stats = getStats(data, config, selections?.[config?.statTargetFilter], config?.statTargetFilter)

  const filterOptions = useMemo(() => {
    if (!!config?.filters?.length) {
      const options = config.filters.reduce((acc, item) => {
        let opt = []
        if (!!item?.getOptionsFromFilters) {
          opt = parseOptions(filters[item.optionsKey], item)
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
    return constructChart({
      data,
      config,
      selection: selections?.[config?.statTargetFilter],
      filter: config?.statTargetFilter,
    });
  }, [data, config, selections]);

  const handleFilterChange = (opt, filter) => {
    if (filter?.type !== "trigger") {
      setSelections({ ...selections, [filter?.name]: opt });
    } else if (!!onFilterChange) {
      onFilterChange({
        field: filter?.updateKey,
        value: opt[filter.optionIdKey],
      });
    }
  }

  useEffect(() => {
    if (!!config) {
      if (!!config?.filters?.length && !!Object.keys(filterOptions)?.length) {
        const selections = {}
        config.filters.forEach(filter => {
          if (filter?.type === "trigger") {
            const selection = filterOptions[filter.name]?.find(opt => opt.key === filters?.[filter.name]) || filterOptions[filter.name][0]
            selections[filter.name] = selection
          } else {
            selections[filter.name] = filterOptions[filter.name][0]
          }
        })
        setSelections(selections)
      }
    }
  }, [config, filters, filterOptions]);

  console.log({ filters, selections, filterOptions })

  return (
    <StatWithColumnChartWidgetContainer isEmpty={!data?.length}>
      <Header>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config?.title || ""} />}
          {
            !!config?.filters?.length && (
              config.filters.map(item => (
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
            )
          }
        </TitleContainer>
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
        {
          !!stats && (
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
          )
        }
        {
          !!chartOptions && (
            <ChartContainer>
              <Chart options={chartOptions} />
            </ChartContainer>
          )
        }
        {
          (!data?.length || !stats || !chartOptions) && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </StatWithColumnChartWidgetContainer>
  );
};

export default StatWithColumnChartWidget;
