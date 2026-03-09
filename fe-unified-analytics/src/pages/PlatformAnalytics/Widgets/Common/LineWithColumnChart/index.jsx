import { useMemo } from "react";
import {
  LineWithColumnChartContainer,
  Header,
  Content,
} from "./styles";

import Title from "../../../../../components/common/Title";
import Chart from "../../../../../components/common/Chart";

import { constructChart } from "./helpers";

const LineWithColumnChart = ({ data, config }) => {
  const chartOptions = useMemo(() => {
    return constructChart({ data, config });
  }, [data, config]);

  return (
    <LineWithColumnChartContainer>
      <Header>
        <Title text={config?.title || ""} />
      </Header>
      <Content>
        <Chart options={chartOptions} />
      </Content>
    </LineWithColumnChartContainer>
  );
}

export default LineWithColumnChart;