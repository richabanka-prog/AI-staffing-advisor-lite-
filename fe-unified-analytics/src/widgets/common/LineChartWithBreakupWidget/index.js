import React, { useMemo, useState } from "react";

import {
  LineChartWithBreakupWidgetContainer,
  Header,
  ContentContainer,
  ChartContainer,
  ChartScoreContainer,
  LabelText,
  ScoreText,
  EmptyContainer,
  BreakupChartContainer,
  InfoContainer,
  Arrow,
  IconContainer
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import EmptyText from "../../../components/common/EmptyText";
import Icon from "../../../components/common/Icon";
import HorizontalBreakupChart from "../../../components/common/HorizontalBreakupChart";

import {
  constructChart,
  getScore,
  parseLegends,
  parseBreakupData
} from "./helpers";

const LineChartWithBreakupWidget = ({ data, config, uiConfig }) => {
  const [isInfoHovering, toggleHovering] = useState(false)

  const score = getScore(data, config)
  const breakupData = parseBreakupData(data, config)
  const legends = parseLegends(data, config)

  const chartOptions = useMemo(() => {
    return constructChart(data, config);
  }, [data, config]);

  return (
    <LineChartWithBreakupWidgetContainer>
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
        (!!chartOptions || !!breakupData?.length || !!score) && (
          <ContentContainer>
            <ChartContainer>
              <ChartScoreContainer>
                <ScoreText>{score.value}</ScoreText>
                <LabelText>{score.label}</LabelText>
              </ChartScoreContainer>
              <Chart options={chartOptions} />
            </ChartContainer>
            <BreakupChartContainer>
              <HorizontalBreakupChart
                breakup={breakupData}
                colors={config.colors}
                legends={legends}
                horizontalBreakupChartContainerStyle={{ paddingTop: "5rem" }}
              />
            </BreakupChartContainer>
          </ContentContainer>
        )
      }
      {
        (!chartOptions && !breakupData?.length && !score) && (
          <EmptyContainer>
            <EmptyText text="No data available" />
          </EmptyContainer>
        )
      }
    </LineChartWithBreakupWidgetContainer>
  );
};

export default LineChartWithBreakupWidget;
