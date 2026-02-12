import React, { useEffect, useMemo, useState } from "react";

import {
  RecruiterOverloadEntityDistributionChartWidgetContainer,
  Header,
  ContentContainer,
  ChartContainer,
  LegendsContainer,
  Legend,
  Marker,
  Label,
} from "./styles";

import Title from "../../../../components/common/Title";
import Chart from "../../../../components/common/Chart";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";

import { constructChart } from "./helpers";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";

const RecruiterOverloadEntityDistributionChartWidget = ({
  config,
  data,
}) => {
  const chartOptions = useMemo(() => {
    if (!data || !config) return null
    return constructChart({ data, config });
  }, [data, config]);

  const orientation = config?.orientation || "horizontal"

  return (
    <RecruiterOverloadEntityDistributionChartWidgetContainer isEmpty={!data || !chartOptions}>
      <Header>
        <Title text={config?.title || ""} />
      </Header>
      {
        (!!chartOptions && !!data) && (
          <ContentContainer orientation={orientation}>
            <ChartContainer>
              <Chart options={chartOptions} />
            </ChartContainer>
            {/* <LegendsContainer>
            {chartOptions?.legends &&
              chartOptions.legends.map((legend) => (
                <Legend key={legend.label}>
                  <Marker color={legend.color} />
                  <Label>{legend.label}</Label>
                </Legend>
              ))}
          </LegendsContainer> */}
          </ContentContainer>
        )
      }
      {(!data || !chartOptions) && (
        <EmptyStateWithSVG />
      )}
    </RecruiterOverloadEntityDistributionChartWidgetContainer>
  );
};

export default RecruiterOverloadEntityDistributionChartWidget;
