import React, { useMemo } from "react";

import {
  PieChartWithLegendsWidgetContainer,
  Header,
  ContentContainer,
  ChartContainer,
  LegendsContainer,
  Legend,
  Marker,
  Label,
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";

import { constructChartDataAndLegends, parseData } from "./helpers";

const PieChartWithLegendsWidget = ({ config, data, uiConfig }) => {
  const chartOptions = useMemo(() => {
    const parsedData = parseData(data, config);
    return constructChartDataAndLegends(parsedData);
  }, [data, config]);

  return (
    <PieChartWithLegendsWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {chartOptions && (
        <ContentContainer>
          <ChartContainer>
            <Chart options={chartOptions?.options} />
          </ChartContainer>
          <LegendsContainer>
            {chartOptions?.legends &&
              chartOptions.legends.map((legend, index) => (
                <Legend key={index}>
                  <Marker color={legend.color} />
                  <Label>{legend.label}</Label>
                </Legend>
              ))}
          </LegendsContainer>
        </ContentContainer>
      )}
    </PieChartWithLegendsWidgetContainer>
  );
};

export default PieChartWithLegendsWidget;
