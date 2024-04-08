import React, { useMemo } from 'react';

import {
  StatWithLineChartWidgetContainer,
  Header,
  ContentContainer,
  StatsContainer,
  ChartContainer,
  StatText
} from "./styles"

import Icon from '../../../components/common/Icon';
import Chart from '../../../components/common/Chart';
import Title from '../../../components/common/Title';

import { constructChart } from "./helpers"

const StatWithLineChartWidget = ({
  data,
  config
}) => {
  const chartOptions = useMemo(() => {
    return constructChart(data, config)
  }, [data, config])

  const stat = (() => {
    if (!data?.length || !config) return ""
    return data[0][config.statTargetKey][[config.statValueKey]]
  })()

  return (
    <StatWithLineChartWidgetContainer>
      <Header>
        <Title text={config?.title || ""} />
      </Header>
      <ContentContainer>
        <StatsContainer>
          <Icon name="report" alt="people" />
          <StatText>{stat}</StatText>
        </StatsContainer>
        <ChartContainer>
          {
            !!chartOptions && (
              <Chart options={chartOptions} />
            )
          }
        </ChartContainer>
      </ContentContainer>
    </StatWithLineChartWidgetContainer>
  );
}

export default StatWithLineChartWidget;
