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
  InfoContainer,
  Arrow,
  IconContainer,
  TitleContainer
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import ProgressBarList from "../../../components/common/ProgressBarList";
import Icon from "../../../components/common/Icon";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { constructChart, getScore, getProgressBarStats } from "./helpers";

const LineChartWithProgressStatsWidget = ({
  data,
  config,
  onDownload
}) => {
  const [isInfoHovering, toggleHovering] = useState(false)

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
              <>
                <IconContainer>
                  <Icon
                    name="info"
                    onMouseEnter={() => toggleHovering(true)}
                    onMouseLeave={() => toggleHovering(false)}
                    height="18"
                    width="18"
                    style={{ cursor: "pointer", paddingTop: "0.1rem", position: "relative" }}
                  />
                  {
                    isInfoHovering && <Arrow />
                  }
                </IconContainer>
                {
                  isInfoHovering && (
                    <>
                      <InfoContainer>
                        <p>{config?.infoText || ""}</p>
                      </InfoContainer>
                    </>
                  )
                }
              </>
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
