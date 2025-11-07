import React, { useMemo, useState, useEffect } from "react";

import {
  TrafficAndReachContainer,
  Header,
  ContentContainer,
  StatsContainer,
  ChartContainer,
  StatValue,
  StatLabel,
  StatDescriptionText,
  StatDescriptionContainer,
} from "./styles";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import Chart from "../../../components/common/Chart";
import Icon from "../../../components/common/Icon";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import { constructChart, getStats } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const TrafficAndReach = ({
  data,
  config,
  filters,
  onFilterChange,
}) => {
  const [selection, setSelection] = useState(null);

  const stats = getStats(data, config, selection)

  const chartOptions = useMemo(() => {
    return constructChart(data, config, selection);
  }, [data, config, selection]);

  const handleVistorsFilterChange = (option) => {
    if (onFilterChange) {
      onFilterChange({
        field: config?.updateKey,
        value: option.key,
      });
      onTrackMixPanelEvent(
        "Traffic and reach Option Selected",
        {
          [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
          "Screen name": config?.screenName || "Career Analytics",
          "Visitors Selected": option?.display
        }
      );
    }
  };

  useEffect(() => {
    if (!!filters?.metric && !!config?.options?.length) {
      setSelection(config.options.find((item) => item.key === filters.metric));
    }
  }, [config?.options, filters]);

  return (
    <TrafficAndReachContainer isEmpty={!(data?.length || 0)}>
      <Header>
        {config?.showTitle && <Title text={config?.title || ""} />}
        {
          (!!config?.optionSelection && !!config?.options?.length) && (
            <Dropdown
              options={config?.options}
              idKey="display"
              valueKey="display"
              selected={selection}
              onChange={handleVistorsFilterChange}
            />
          )
        }
      </Header>
      {
        !!data?.length && (
          <ContentContainer>
            {
              (!!stats) && (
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
              (!!chartOptions) && (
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
          <WidgetEmptyState />
        )
      }
    </TrafficAndReachContainer>
  );
};

export default TrafficAndReach;
