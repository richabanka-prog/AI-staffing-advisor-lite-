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
  InfoContainer,
  Arrow,
} from './styles';

import Title from '../../../../components/common/Title';
import Chart from '../../../../components/common/Chart';
import WidgetEmptyState from '../../../../components/common/WidgetEmptyState';
import Icon from '../../../../components/common/Icon';

import { BOTTLENECK_MESSAGE, constructChart, constructStats, LEGENDS } from './helpers';
import EmptyStateWithSVG from '../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG';
import { fontGrid } from '@mui/material/styles/cssUtils';

const FunnelBottleneck = ({
  data,
  insight,
  config,
}) => {
  const [chartWidth, setChartWidth] = useState(0)
  const [isInfoHovering, toggleHovering] = useState(false)

  const stats = useMemo(() => {
    if (!data?.length || !config) return null
    return constructStats({ data, config, insight })
  }, [data, config, insight])

  const chartOptions = useMemo(() => {
    if (!data?.length || !config) return null
    return constructChart({ data, config, onLoad: setChartWidth })
  }, [data, config])

  const statWidth = (chartWidth / stats?.length)

  return (
    <FunnelBottleneckContainer isEmpty={!data?.length || !chartOptions}>
      <Header>
        <TitleContainer>
          <Title text={config?.title || ""} />
          <Subtitle>This chart compares the average funnel metrics for orders with funnel bottlenecks against those without.</Subtitle>
        </TitleContainer>
      </Header>
      <Body>
        {
          !!stats?.length && (
            <StatsContainer style={{ width: `${chartWidth}px` }}>
              {
                stats.map((stat, index, self) => (
                  <Stats
                    key={stat.title}
                    style={{ width: `${statWidth}px` }}
                    onMouseEnter={() => {
                      if (stat.isBottleneck) {
                        toggleHovering(true)
                      }
                    }}
                    onMouseLeave={() => {
                      if (stat.isBottleneck) {
                        toggleHovering(false)
                      }
                    }}
                  >
                    <Title
                      title={stat.title}
                      text={stat.title}
                      styles={{
                        overflow: "hidden",
                        wordBreak: "break-all",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                        fontSize:"13px", 
                        fontWeight: 500,     
                        color: stat.isBottleneck ? "#D32F2F" : "#374151",
                        cursor: stat.isBottleneck ? "pointer" : "default",
                      }}
                    />
                    {
                      isInfoHovering && stat.isBottleneck && (
                        <>
                          <InfoContainer isFirst={index === 0} isLast={index === self.length - 1}>
                            {`The ${stat.title} ${BOTTLENECK_MESSAGE} ${stat.title} issue`}
                          </InfoContainer>
                          {/* <Arrow /> */}
                        </>
                      )
                    }
                    <ValueContainer>
                      <Value>{stat.value}</Value>
                      {
                        !!stat?.drop && (
                          <DropContainer>
                            <Icon name="redDown" height="6" width="10" />
                            <Drop>{stat.drop}</Drop>
                          </DropContainer>
                        )
                      }
                    </ValueContainer>
                    <ValueContainer>
                      <OverallValue>{stat.overallValue}</OverallValue>
                      {
                        !!stat?.overallDrop && (
                          <DropContainer>
                            <Icon name="redDown" height="6" width="10" />
                            <Drop>{stat.overallDrop}</Drop>
                          </DropContainer>
                        )
                      }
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
          !chartOptions && <EmptyStateWithSVG />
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