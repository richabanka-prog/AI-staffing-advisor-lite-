import React, { useMemo, useState, useEffect } from "react";

import {
  HiringFunnelContainer,
  Header,
  Body,
  ChartContainer,
  InfoContainer,
  Content,
  InfoValue,
} from "./styles";

import Title from "../../../../components/common/Title";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";
import Chart from "../../../../components/common/Chart";
import Dropdown from "../../../../components/common/Dropdown";

import {
  constructChart,
} from "./helpers";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const HiringFunnelWidget = ({
  data,
  config,
  filters,
  onFilterChange,
  hideDrops = false,
  hideHeader = false,
  showBackfill = false
}) => {
  const [selectedMetric, setSelectedMetric] = useState(null);

  const chartOptions = useMemo(() => {
    if (!data?.length || !config) return null
    return constructChart({ data, config, showBackfill })
  }, [data, config, showBackfill])

  const withdraws = useMemo(() => {
    if (!data?.length || !config) return null
    return data.find(item => item[config.titleKey] === config.withdrawsKey)?.[config.statKey]
  }, [data, config])

  const handleFilterChange = (option) => {
    onFilterChange({
      field: config.sourceUpdateKey,
      value: option.key
    })
  }

  useEffect(() => {
    if (!!filters?.source) {
      const option = config?.options?.find(o => o.key === filters?.source)
      setSelectedMetric(option || null)
    }
  }, [JSON.stringify(config), JSON.stringify(filters)])

  return (
    <HiringFunnelContainer isEmpty={!data?.length || !chartOptions}>
      {!hideHeader && (
        <Header>
          <Title text={config?.title || ""} />
          {
            !!config?.options?.length && (
              <Dropdown
                idKey="display"
                valueKey="display"
                options={config?.options || []}
                selected={selectedMetric}
                onChange={handleFilterChange}
                customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
              />
            )
          }
        </Header>
      )}
      <Body>
        {!hideHeader && (!!data?.length) && (
          <InfoContainer>
            Total application withdrawals :
            <InfoValue>{withdraws?.toLocaleString()}</InfoValue>
          </InfoContainer>
        )}
        {
          (!!data?.length && !!chartOptions) && (
            <Content>
              {
                !!chartOptions && (
                  <ChartContainer>
                    <Chart options={chartOptions} />
                  </ChartContainer>
                )
              }
            </Content>
          )
        }
        {
          !chartOptions && <EmptyStateWithSVG />
        }
      </Body>
    </HiringFunnelContainer>
  );
};

export default HiringFunnelWidget;
