import React, { useMemo, useState } from "react";

import {
  LineChartWithProgressStatsWidgetContainer,
  Header,
  Body,
  ChartContainer,
  ChartScoreContainer,
  LabelText,
  ScoreText,
  ProgressBarContainer,
  TitleContainer
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import ProgressBarList from "../../../components/common/ProgressBarList";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";
import InfoPopup from "../../../components/common/InfoPopup";

import { constructChart, getScore, getProgressBarStats } from "./helpers";

const LineChartWithProgressStatsWidget = ({
  data,
  config,
  onDownload
}) => {
  const score = getScore(data, config)

  const progressBarStats = getProgressBarStats(data, config)

  const chartOptions = useMemo(() => {
    return constructChart(data, config);
  }, [JSON.stringify({ data, config })]);

  return (
    <LineChartWithProgressStatsWidgetContainer isEmpty={!chartOptions && !progressBarStats?.length && !score}>
      <Header>
        <TitleContainer>
          {config?.showTitle && <Title text={config?.title || ""} />}
          {
            !!config?.infoText && (
              <InfoPopup text={config?.infoText || ""} />
            )
          }
        </TitleContainer>
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
        {
          (!!chartOptions || !!progressBarStats?.length || !!score) && (
            <>
              <ChartContainer>
                <ChartScoreContainer>
                  <ScoreText>{score.value}</ScoreText>
                  <LabelText>{score.label}</LabelText>
                </ChartScoreContainer>
                <Chart options={chartOptions} />
              </ChartContainer>
              <ProgressBarContainer>
                <ProgressBarList data={progressBarStats} />
              </ProgressBarContainer>
            </>
          )
        }
        {
          (!chartOptions && !progressBarStats?.length && !score) && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </LineChartWithProgressStatsWidgetContainer>
  );
};

export default LineChartWithProgressStatsWidget;
