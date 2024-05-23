import React, { useMemo } from "react";

import {
  LineChartWithProgressStatsWidgetContainer,
  Header,
  ContentContainer,
  ChartContainer,
  ChartScoreContainer,
  LabelText,
  ScoreText,
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import ProgressBarList from "../ProgressBarList";

import { constructChart, getScore, getProgressBarStats } from "./helpers";

const LineChartWithProgressStatsWidget = ({ data, config, uiConfig }) => {
  const score = getScore(data, config);

  const progressBarStats = getProgressBarStats(data, config);

  const chartOptions = useMemo(() => {
    return constructChart(data, config);
  }, [data, config]);

  return (
    <LineChartWithProgressStatsWidgetContainer>
      <Header>
        {config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      <ContentContainer>
        <ChartContainer>
          <ChartScoreContainer>
            <ScoreText>{Math.floor(score.value)}</ScoreText>
            <LabelText>{score.label}</LabelText>
          </ChartScoreContainer>
          <Chart options={chartOptions} />
        </ChartContainer>
        <ProgressBarList data={progressBarStats} />
      </ContentContainer>
    </LineChartWithProgressStatsWidgetContainer>
  );
};

export default LineChartWithProgressStatsWidget;
