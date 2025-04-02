import React, { useMemo, useState, useEffect } from "react";

import {
  MultipleColumnChartWidgetContainer,
  Header,
  ChartContainer,
  EmptyContainer,
  Legend,
  LegendsContainer,
  Marker,
  Label,
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import EmptyText from "../../../components/common/EmptyText";

import { constructChartOptions } from "./helpers";

const MultipleColumnChartWidget = ({ config, data, uiConfig }) => {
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
    <MultipleColumnChartWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
      </Header>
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
      {(!!data?.length && config?.legends) && (
        <LegendsContainer>
          {config?.legends.map((legend) => (
            <Legend key={legend.name}>
              <Marker color={legend.color} />
              <Label>{legend.name}</Label>
            </Legend>
          ))}
        </LegendsContainer>
      )}
    </MultipleColumnChartWidgetContainer>
  );
};

export default MultipleColumnChartWidget;
