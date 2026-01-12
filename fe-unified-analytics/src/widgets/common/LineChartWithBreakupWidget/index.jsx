import React, { useMemo, useState } from "react";

import {
  LineChartWithBreakupWidgetContainer,
  Header,
  Body,
  ChartContainer,
  ChartScoreContainer,
  LabelText,
  ScoreText,
  BreakupChartContainer,
  InfoContainer,
  Arrow,
  IconContainer
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import Icon from "../../../components/common/Icon";
import HorizontalBreakupChart from "../../../components/common/HorizontalBreakupChart";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import {
  constructChart,
  getScore,
  parseLegends,
  parseBreakupData
} from "./helpers";

const LineChartWithBreakupWidget = ({ data, config }) => {
  const [isInfoHovering, toggleHovering] = useState(false)

  const score = getScore(data, config)
  const breakupData = parseBreakupData(data, config)
  const legends = parseLegends(data, config)

  const chartOptions = useMemo(() => {
    return constructChart(data, config);
  }, [JSON.stringify({ data, config })]);

  return (
    <LineChartWithBreakupWidgetContainer isEmpty={!chartOptions && !breakupData?.length && !score}>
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
                    <InfoContainer>
                      <p>{config?.infoText || ""}</p>
                    </InfoContainer>
                  </>
                )
              }
            </>
          )
        }
      </Header>
      <Body>
        {
          (!!chartOptions || !!breakupData?.length || !!score) && (
            <>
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
            </>
          )
        }
        {
          (!chartOptions && !breakupData?.length && !score) && (
            <WidgetEmptyState />
          )
        }
      </Body>
    </LineChartWithBreakupWidgetContainer>
  );
};

export default LineChartWithBreakupWidget;
