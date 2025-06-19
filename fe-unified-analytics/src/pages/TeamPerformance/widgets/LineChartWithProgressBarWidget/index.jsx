import React, { useMemo, useState } from "react";

import {
  LineChartWithProgressStatsWidgetContainer,
  Header,
  ContentContainer,
  ChartContainer,
  ChartScoreContainer,
  LabelText,
  ScoreText,
  ProgressBarContainer,
  InfoContainer,
  Arrow,
  IconContainer
} from "./styles";

import Title from "../../../../components/common/Title";
import Chart from "../../../../components/common/Chart";
import ProgressBarList from "../../../../components/common/ProgressBarList";
import Icon from "../../../../components/common/Icon";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";

import { constructChart, getScore, getProgressBarStats } from "./helpers";

const LineChartWithProgressStatsWidget = ({ data, config, uiConfig }) => {
  const [isInfoHovering, toggleHovering] = useState(false)

  const score = getScore(data, config)

  const progressBarStats = getProgressBarStats(data, config)

  const chartOptions = useMemo(() => {
    return constructChart(data, config, uiConfig);
  }, [data, config]);

  return (
    <LineChartWithProgressStatsWidgetContainer isEmpty={!chartOptions && !progressBarStats?.length && !score}>
      <Header>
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
                    <InfoContainer screenWidth={uiConfig?.width}>
                      <p>{config?.infoText || ""}</p>
                    </InfoContainer>
                  </>
                )
              }
            </>
          )
        }
      </Header>
      {
        (!!chartOptions || !!progressBarStats?.length || !!score) && (
          <ContentContainer>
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
          </ContentContainer>
        )
      }
      {
        (!chartOptions && !progressBarStats?.length && !score) && (
          <WidgetEmptyState />
        )
      }
    </LineChartWithProgressStatsWidgetContainer>
  );
};

export default LineChartWithProgressStatsWidget;
