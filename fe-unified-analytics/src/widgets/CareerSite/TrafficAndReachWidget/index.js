import React, { useMemo, useState, useEffect } from "react";

import {
  TrafficAndReachWidgetContainer,
  Header,
  ContentContainer,
  StatsContainer,
  ChartContainer,
  StatValue,
  StatLabel,
  StatDescriptionText,
  StatDescriptionContainer,
  EmptyContainer
} from "./styles";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import Chart from "../../../components/common/Chart";
import Icon from "../../../components/common/Icon";
import EmptyText from "../../../components/common/EmptyText";

import { constructChart, getStats } from "./helpers";

const TrafficAndReachWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onTriggerLocalFilter
}) => {
  const [selection, setSelection] = useState(null);

  const stats = getStats(data, config, selection)

  const chartOptions = useMemo(() => {
    return constructChart(data, config, selection);
  }, [data, config, selection]);

  const handleVistorsFilterChange = (option) => {
    if (onTriggerLocalFilter) {
      onTriggerLocalFilter({
        field: config?.visitorsUpdateFilterKey,
        value: option.key,
      });
    }
  };

  useEffect(() => {
    if (!!filters?.visitors && !!config?.options?.length) {
      setSelection(config.options.find((item) => item.key === filters.visitors));
    }
  }, [config?.options, filters]);

  return (
    <TrafficAndReachWidgetContainer isEmpty={!(data?.length || 0)}>
      <Header>
        {config?.showTitle && <Title text={config?.title || ""} />}
        {
          (!!config?.optionSelection && !!data?.length) && (
            <Dropdown
              options={config?.options}
              idKey="display"
              valueKey="display"
              selected={selection}
              onChange={handleVistorsFilterChange}
              customOptionsContainerStyle={{ width: "100%" }}
            />
          )
        }
      </Header>
      {
        !!data?.length && (
          <ContentContainer>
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
          </ContentContainer>
        )
      }
      {
        !data?.length && (
          <EmptyContainer>
            <EmptyText text="No data available" />
          </EmptyContainer>
        )
      }
    </TrafficAndReachWidgetContainer>
  );
};

export default TrafficAndReachWidget;
