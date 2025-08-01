import React, { useMemo, useState, useEffect } from "react";

import {
  HiringFunnelContainer,
  Header,
  Body,
  Stat,
  Stats,
  StatsContainer,
  Value,
  StatTitle,
  ChartContainer,
  StatContainer,
  DropContainer,
  InfoContainer,
  Content,
  InfoValue,
} from "./styles";

import Title from "../../../../components/common/Title";
import EmptyText from "../../../../components/common/EmptyText";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";
import Tooltip from "../../../../components/common/Tooltip";
import Chart from "../../../../components/common/Chart";
import Dropdown from "../../../../components/common/Dropdown";
import Icon from "../../../../components/common/Icon";

import {
  constructChart,
  constructStats,
} from "./helpers";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../utils/helpers";

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const HiringFunnelWidget = ({
  data,
  config,
  filters,
  onFilterChange
}) => {
  const [selectedMetric, setSelectedMetric] = useState(null);

  const chartOptions = useMemo(() => {
    if (!data?.length || !config) return null
    return constructChart({ data, config })
  }, [data, config])

  const stats = useMemo(() => {
    if (!data?.length || !config) return null
    return constructStats({ data, config })
  }, [data, config])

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
      <Body>
        {
          (!!data?.length && withdraws) && (
            <InfoContainer>
              Total application withdraws :
              <InfoValue>{withdraws?.toLocaleString()}</InfoValue>
            </InfoContainer>
          )
        }
        {
          (!!data?.length && stats?.length && !!chartOptions) && (
            <Content>
              {
                !!chartOptions && (
                  <ChartContainer>
                    <Chart options={chartOptions} />
                  </ChartContainer>
                )
              }
              {
                (!!stats?.length && !!chartOptions) && (
                  <StatsContainer style={{ height: `${chartOptions?.chart?.height}px` }}>
                    {
                      stats.map((stat, index, self) => (
                        <Stats key={stat.name}>
                          <Tooltip text={stat.name} position="bottom">
                            <StatTitle>{stat.name}</StatTitle>
                          </Tooltip>
                          {stat.value !== 0 ? (
                            <StatContainer>
                              <Value>{formatNumberThousandSeparatedWithoutCurrency(stat.value, "compact")}</Value>
                              <DropContainer>
                                {!!stat?.drop && <Icon name="redDown" />}
                                <Stat>{stat.drop}</Stat>
                              </DropContainer>
                            </StatContainer>
                          ) : (
                            <EmptyText text="No data" style={{ width: "max-content" }} />
                          )}
                        </Stats>
                      ))
                    }
                  </StatsContainer>
                )
              }
            </Content>
          )
        }
        {
          !chartOptions && <WidgetEmptyState />
        }
      </Body>
    </HiringFunnelContainer>
  );
};

export default HiringFunnelWidget;
