import { useMemo } from "react";

import {
  DonutChartContainer,
  Header,
  Body,
  ChartContainer,
} from "./styles";

import Title from "../../../../../components/common/Title";
import Chart from "../../../../../components/common/Chart";

import { constructPieChart } from "./helpers";

const DonutChart = ({ config, data }) => {
  const chartOptions = useMemo(() => {
    return constructPieChart({ data, config });
  }, [data, config]);

  return (
    <DonutChartContainer>
      <Header>
        {!!config?.showTitle && <Title text={config.title} />}
      </Header>
      <Body>
        <ChartContainer>
          {!!chartOptions && <Chart options={chartOptions} />}
        </ChartContainer>
      </Body>
    </DonutChartContainer>
  );
}

export default DonutChart;