import React, { useMemo } from "react";

import {
  Body,
  CompareContainer,
  Header,
} from "./styles";

import Chart from "../../../../../components/common/Chart";
import Title from "../../../../../components/common/Title";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";

import { constructChart } from "./helpers";

const ColumnChart = ({
  data,
  config
}) => {
  const chartOptions = useMemo(() => {
    if (!data || !config) return null;

    return constructChart({
      data,
      config,
    });
  }, [data, config]);

  return (
    <CompareContainer>
      <Header>
        {!!config?.showTitle && <Title text={config.title} />}
      </Header>
      <Body>
        {!!chartOptions && <Chart options={chartOptions} />}
        {(!chartOptions || !data) && <WidgetEmptyState />}
      </Body>
    </CompareContainer>
  );
};

export default ColumnChart;