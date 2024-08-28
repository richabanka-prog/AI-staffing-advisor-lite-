import React, { useMemo, useState, useEffect } from "react";

import {
  PageLoadTimeWidgetContainer,
  Header,
  ChartContainer,
  EmptyContainer,
  StatContainer,
  StatValue,
  StatLabel,
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import EmptyText from "../../../components/common/EmptyText";

import { constructChartOptions } from "./helpers";

const PageLoadTimeWidget = ({ config, data, uiConfig }) => {
  const [selection, setSelection] = useState(null);

  const chartOptions = useMemo(() => {
    return constructChartOptions({ data, config, uiConfig });
  }, [data, config, selection, uiConfig]);

  useEffect(() => {
    if (!!config?.options?.length) {
      setSelection((sel) => sel || config?.options[0]);
    }
  }, [config]);

  return (
    <PageLoadTimeWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
      {!!config?.showStat && (
        <StatContainer>
          <StatValue>1 sec</StatValue>
          <StatLabel>0.1s from last month</StatLabel>
        </StatContainer>
      )}
      {!!data?.length && !!chartOptions && (
        <ChartContainer>
          <Chart options={chartOptions} />
        </ChartContainer>
      )}
      {(!data?.length || !chartOptions) && (
        <EmptyContainer>
          <EmptyText text="No data available" />
        </EmptyContainer>
      )}
    </PageLoadTimeWidgetContainer>
  );
};

export default PageLoadTimeWidget;
