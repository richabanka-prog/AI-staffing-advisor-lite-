import React, { useMemo, useState } from 'react';

import {
  LineChartWithProgressStatsWidgetContainer,
  Header,
  ContentContainer,
  StatsContainer,
  ChartContainer,
  StatContainer,
  LabelContainer,
  ChartScoreContainer,
  LabelText,
  ScoreText
} from "./styles"

import Title from '../../../components/common/Title';
import Dropdown from '../../../components/common/Dropdown';
import StatsCard from '../../../components/common/StatsCard';
import Chart from '../../../components/common/Chart';

import { constructChart } from './helpers';
import ProgressBar from '../../../components/common/ProgressBar';

const LOCATIONS = [
  {
    name: "Unique visitors"
  },
  {
    name: "Mumbai"
  }
]

const LineChartWithProgressStatsWidget = ({
  data,
  config
}) => {

  const chartOptions = useMemo(() => {
    return constructChart(data, config)
  }, [data, config])

  return (
    <LineChartWithProgressStatsWidgetContainer>
      <Header>
        {
          config?.showTitle && <Title text={config?.title || ""} />
        }
      </Header>
      <ContentContainer>
        <ChartContainer>
          <ChartScoreContainer>
            <ScoreText>18%</ScoreText>
            <LabelText>Conversion</LabelText>
          </ChartScoreContainer>
          <Chart options={chartOptions} />
        </ChartContainer>
        <StatsContainer>
          <StatContainer>
            <LabelContainer>
              <LabelText>Directly landing on career site</LabelText>
              <LabelText>83</LabelText>
            </LabelContainer>
            <ProgressBar value={82} color="#6E78D9" />
          </StatContainer>
          <StatContainer>
            <LabelContainer>
              <LabelText>Directly landing on career site</LabelText>
              <LabelText>83</LabelText>
            </LabelContainer>
            <ProgressBar value={27} color="#6E78D9" />
          </StatContainer>
        </StatsContainer>
      </ContentContainer>
    </LineChartWithProgressStatsWidgetContainer>
  );
}

export default LineChartWithProgressStatsWidget;
