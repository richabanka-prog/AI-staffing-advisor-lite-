import React, { useMemo, useRef } from "react";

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
import Tooltip from "../../../components/common/Tooltip";

import { parseStat } from "./helpers";

const StatWithChartWidget = ({
  data,
  config
}) => {
  const containerRef = useRef(null)

  const stat = useMemo(() => {
    if (!data?.length || !config) return null
    return parseStat({ data, config })
  }, [JSON.stringify(data), JSON.stringify(config)])

  return (
    <StatWithChartWidgetContainer isEmpty={!stat} ref={containerRef}>
      <Body>
        <StatContainer>
          <Icon name={config?.icon} alt={config?.icon} height={config?.iconHeight} width={config?.iconWidth} />
          <TitleContainer>
            <Tooltip text={config?.title || ""} position="bottom">
              <Title maxWidth={containerRef.current?.clientWidth - 48 - 24 - 16}>{config?.title || ""}</Title>
            </Tooltip>
            <Value>{stat?.value || "N/A"}</Value>
            {
              !!stat?.diff && (
                <Change>
                  <Icon name={stat.diff.icon} />
                  {stat.diff.value}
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