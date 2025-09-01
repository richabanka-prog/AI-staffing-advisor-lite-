import React, { useMemo } from "react";

import {
  StatWithChartWidgetContainer,
  StatContainer,
  TitleContainer,
  Body,
  Title,
  Value,
  ChartContainer,
  Change
} from "./styles";

import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Icon from "../../../components/common/Icon";
import Chart from "../../../components/common/Chart";

import { parseStat } from "./helpers";

const StatWithChartWidget = ({
  data,
  config
}) => {
  const stat = useMemo(() => {
    if (!data?.length || !config) return null
    return parseStat({ data, config })
  }, [JSON.stringify(data), JSON.stringify(config)])

  return (
    <StatWithChartWidgetContainer isEmpty={!stat}>
      <Body>
        <StatContainer>
          <Icon name={config?.icon} alt={config?.icon} height={config?.iconHeight} width={config?.iconWidth} />
          <TitleContainer>
            <Title>{config?.title || ""}</Title>
            <Value>{stat?.value || "N/A"}</Value>
            {
              !!stat?.diff && (
                <Change>
                  <Icon name={stat.diff.icon} />
                  {stat.diff.value} from previous period
                </Change>
              )
            }
          </TitleContainer>
        </StatContainer>
        {
          !!stat?.chart && (
            <ChartContainer>
              <Chart options={stat?.chart} />
            </ChartContainer>
          )
        }
      </Body>
      {/* {
        (!data?.length) && <WidgetEmptyState />
      } */}
    </StatWithChartWidgetContainer>
  );
};

export default StatWithChartWidget;