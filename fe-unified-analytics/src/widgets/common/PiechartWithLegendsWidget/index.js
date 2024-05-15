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
import EmptyText from "../../../components/common/EmptyText";

const PieChartWithLegendsWidget = ({ config, data, uiConfig }) => {
  const chartOptions = useMemo(() => {
    const parsedData = parseData(data, config);
    return constructChartDataAndLegends(parsedData, uiConfig);
  }, [data, config]);

  return (
    <PieChartWithLegendsWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {!!chartOptions && !!data.length ? (
        <ContentContainer screenWidth={uiConfig?.width}>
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
      ) : (
        <EmptyText
          text="No data available"
          style={{
            color: "var(--Plain-Gray-400, #9FA6B2)",
            textAlign: "center",
            fontSize: "0.9rem",
            fontWeight: 500,
            position: "absolute",
            top: "50%",
            width: "-webkit-fill-available",
          }}
        />
      )}
    </PieChartWithLegendsWidgetContainer>
  );
};

export default PieChartWithLegendsWidget;
