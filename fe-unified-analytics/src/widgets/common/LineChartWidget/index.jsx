import React, { useMemo } from "react";

import {
  LineChartWidgetContainer,
  HeaderContainer,
  Body,
  ChartContainer,
} from "./styles";

import Chart from "../../../components/common/Chart";
import Title from "../../../components/common/Title";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import { constructChart } from "./helpers";

const LineChartWidget = ({ data, config, }) => {
  const chartOptions = useMemo(() => {
    return constructChart(data, config);
  }, [data, config]);

  return (
    <LineChartWidgetContainer>
      <HeaderContainer>
        {
          config?.showTitle && <Title text={config?.title || ""} />
        }
      </HeaderContainer>
      <Body>
        {
          (!!data?.length && !!chartOptions) && (
            <ChartContainer>
              {!!chartOptions && <Chart options={chartOptions} />}
            </ChartContainer>
          )
        }
        {
          !chartOptions && <WidgetEmptyState />
        }
      </Body>
    </LineChartWidgetContainer>
  );
};

export default LineChartWidget;
