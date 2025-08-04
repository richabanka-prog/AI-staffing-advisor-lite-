import { useMemo, useState } from 'react';

import {
  FunnelBottleneckContainer,
  Header,
  Subtitle,
  Body,
  ChartContainer,
  TitleContainer,
  LegendsContainer,
  LegendItem,
  Bullet,
  LegendLabel,
  StatsContainer,
  Stats,
  Value,
  Drop,
  ValueContainer,
  DropContainer,
  OverallValue,
} from './styles';

import Title from '../../../../components/common/Title';
import Chart from '../../../../components/common/Chart';
import WidgetEmptyState from '../../../../components/common/WidgetEmptyState';
import Icon from '../../../../components/common/Icon';

import { constructChart, constructStats, LEGENDS } from './helpers';

const FunnelBottleneck = ({
  data,
  config,
}) => {
  const [chartWidth, setChartWidth] = useState(0)

  const stats = useMemo(() => {
    if (!data?.length || !config) return null
    return constructStats({ data, config })
  }, [data, config])

  const chartOptions = useMemo(() => {
    if (!data?.length || !config) return null
    return constructChart({ data, config, onLoad: setChartWidth })
  }, [data, config])

  const statWidth = (chartWidth / stats?.length)

  console.log({ data })

  return (
    <FunnelBottleneckContainer isEmpty={!data?.length || !chartOptions}>
      <Header>
        <TitleContainer>
          <Title text={config?.title || ""} />
          <Subtitle>This chart compares the average funnel metrics for jobs with funnel bottlenecks against those without.</Subtitle>
        </TitleContainer>
      </Header>
      <Body>
        {
          !!stats?.length && (
            <StatsContainer style={{ width: `${chartWidth}px` }}>
              {
                stats.map((stat, index, self) => (
                  <Stats key={stat.title} style={{ width: `${statWidth}px` }}>
                    <Title
                      title={stat.title}
                      text={stat.title}
                      styles={{
                        overflow: "hidden",
                        wordBreak: "break-all",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    />
                    <ValueContainer>
                      <Value>{stat.value.toLocaleString("en-US")}</Value>
                      <DropContainer>
                        <Icon name="redDown" />
                        <Drop>{stat.drop}</Drop>
                      </DropContainer>
                    </ValueContainer>
                    <ValueContainer>
                      <OverallValue>{stat.overallValue.toLocaleString("en-US")}</OverallValue>
                      <DropContainer>
                        <Icon name="redDown" />
                        <Drop>{stat.overallDrop}</Drop>
                      </DropContainer>
                    </ValueContainer>
                  </Stats>
                ))
              }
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
          !chartOptions && <WidgetEmptyState />
        }
        {
          !!data?.length && (
            <LegendsContainer>
              {
                LEGENDS.map(legend => (
                  <LegendItem key={legend.label}>
                    <Bullet color={legend.color} />
                    <LegendLabel>{legend.label}</LegendLabel>
                  </LegendItem>
                ))
              }
            </LegendsContainer>
          )
        }
      </Body>
    </FunnelBottleneckContainer>
  );
}

export default FunnelBottleneck;