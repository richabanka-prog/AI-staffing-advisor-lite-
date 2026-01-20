import React, { useMemo } from "react";

import {
  LineChartWithListWidgetContainer,
  HeaderContainer,
  Body,
  ChartContainer,
  ChartScoreContainer,
  ScoreText,
  LabelText,
  ListContainer,
  ListLabel,
  ListValue,
  ListItem
} from "./styles";

import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import { constructChart, getListData, getScore } from "./helpers";

const LineChartWithListWidget = ({ data, config, }) => {
   console.log({data, config})
  const chartOptions = useMemo(() => {
    return constructChart(data, config);
  }, [data, config]);

  const score = useMemo(() => {
    return getScore(data, config);
  }, [data, config]);

  const listData = useMemo(() => {
   return getListData(data, config);
 }, [data, config]);

  return (
    <LineChartWithListWidgetContainer>
      <HeaderContainer>
        {
          config?.showTitle && <Title text={config?.title || ""} />
        }
      </HeaderContainer>
      <Body>
        {
          (!!data?.length && !!chartOptions) && (
            <ChartContainer>
                <ChartContainer>
              <ChartScoreContainer>
                <ScoreText>{score.value}</ScoreText>
                <LabelText>{score.label}</LabelText>
              </ChartScoreContainer>
              <Chart options={chartOptions} />
            </ChartContainer>
            </ChartContainer>
          )
        }
         {/* Conditionally render list */}
         {config?.showList && listData?.length > 0 && (
          <ListContainer>
            {listData.map((item, index) => (
              <ListItem key={index}>
                <ListLabel>{item.label}</ListLabel>
                <ListValue>{item.value}</ListValue>
              </ListItem>
            ))}
          </ListContainer>
        )}
        {
          !chartOptions && <WidgetEmptyState />
        }
      </Body>
    </LineChartWithListWidgetContainer>
  );
};

export default LineChartWithListWidget;
