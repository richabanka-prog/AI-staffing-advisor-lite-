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

import { constructChart } from "./helpers";
import ProgressBarList from "../ProgressBarList";

const LOCATIONS = [
  {
    name: "Unique visitors",
  },
  {
    name: "Mumbai",
  },
];

export const PROGRESS_BAR_DATA = [
  {
    name: "Directly landing on career site",
    value: 83,
  },
  {
    name: "Directly landing on career site",
    value: 83,
  },
];

const LineChartWithProgressStatsWidget = ({ data, config, uiConfig }) => {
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
            <ScoreText>18%</ScoreText>
            <LabelText>Conversion</LabelText>
          </ChartScoreContainer>
          <Chart options={chartOptions} />
        </ChartContainer>
        <ProgressBarList data={PROGRESS_BAR_DATA} />
      </ContentContainer>
    </LineChartWithProgressStatsWidgetContainer>
  );
};

export default LineChartWithProgressStatsWidget;
