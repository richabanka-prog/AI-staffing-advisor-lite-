import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  SpendTrendsWidgetContainer,
  SpendTrendsHeaderTitle,
  SpendTrendsHeaderContainer,
  Icon,
  SpendTrendsHeaderLegend,
  EmptyContainer,
  LegendsContainer,
} from "./styles";

import EmptyText from "../../components/common/EmptyText";

import { constructChart, getMaxValue, getBudgetCap, LEGENDS } from "./helpers";

const SpendTrends = ({ data, config, uiConfig }) => {
  const [extremeValues, setExtremeValues] = useState(null);

  const chartOptions = useMemo(() => {
    if (!!data?.length && !!config && !!extremeValues) {
      const options = constructChart(data, config, extremeValues);
      return options;
    }
    return null;
  }, [data, config, extremeValues]);

  console.log('screen', window.screen)

  console.log('screen', window.screen)

  useEffect(() => {
    if (!!data?.length && !!config) {
      const budgetCap = getBudgetCap(data, config);
      const maxValue = getMaxValue(data, config);
      const extremeValuesObj = {
        max: maxValue * 1.2,
        min: 0,
      };
      if (maxValue < Number(budgetCap)) {
        extremeValuesObj.max = budgetCap * 1.2;
      }
      setExtremeValues(extremeValuesObj);
    }
  }, [data, config]);

  useEffect(() => {
    if (chartOptions) {
      const chart = Highcharts.charts[0];
      if (!!chart) {
        const spendSeries = chart.series.find(
          (series) => series.name === "Predicted Spend"
        );
        const pointIndexToChange = 0;
        const newMarkerOptions = {
          fillColor: "#6D78D8",
          symbol: "circle",
        };

        if (spendSeries?.data?.length) {
          spendSeries.data[pointIndexToChange].update({
            marker: newMarkerOptions,
          });
        }
      }
    }
  }, [chartOptions]);

  useEffect(() => {
    if (chartOptions) {
      const chart = Highcharts.charts[0];
      if (!!chart) {
        const spendSeries = chart.series.find(
          (series) => series.name === "Predicted Spend"
        );
        const pointIndexToChange = 0;
        const newMarkerOptions = {
          fillColor: "#6D78D8",
          symbol: "circle",
        };

        if (spendSeries?.data?.length) {
          spendSeries.data[pointIndexToChange].update({
            marker: newMarkerOptions,
          });
        }
      }
    }
  }, [chartOptions]);

  useEffect(() => {
    if (chartOptions) {
      const chart = Highcharts.charts[0];
      if (!!chart) {
        const spendSeries = chart.series.find(
          (series) => series.name === "Predicted Spend"
        );
        const pointIndexToChange = 0;
        const newMarkerOptions = {
          fillColor: "#6D78D8",
          symbol: "circle",
        };

        if (spendSeries?.data?.length) {
          spendSeries.data[pointIndexToChange].update({
            marker: newMarkerOptions,
          });
        }
      }
    }
  }, [chartOptions]);

  useEffect(() => {
    window.onmessage = (event) => {
      console.log("window message in spend prediction widget", event.data)
    };
    return () => {
      window.onmessage = null;
    };
  }, [])

  return (
    <SpendTrendsWidgetContainer>
      <SpendTrendsHeaderContainer screenWidth={uiConfig?.width}>
        {config?.showTitle && (
          <SpendTrendsHeaderTitle>{config?.title}</SpendTrendsHeaderTitle>
        )}
        <LegendsContainer screenWidth={uiConfig?.width}>
          {LEGENDS.map((legend) => (
            <div key={legend.title}>
              <SpendTrendsHeaderLegend>
                &nbsp;&nbsp;&nbsp;&nbsp;
                <Icon>{legend.imageSrc}</Icon>
                &nbsp;&nbsp; <span>{legend.title}</span>
              </SpendTrendsHeaderLegend>
            </div>
          ))}
        </LegendsContainer>
      </SpendTrendsHeaderContainer>
      {
        !!chartOptions && (
          <HighchartsReact
            highcharts={Highcharts}
            options={chartOptions}
            immutable
          />
        )
      }
      {
        !chartOptions && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
    </SpendTrendsWidgetContainer >
  );
};

export default SpendTrends;
