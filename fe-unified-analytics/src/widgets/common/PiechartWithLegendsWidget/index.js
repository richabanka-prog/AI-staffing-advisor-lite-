import React, { useEffect, useMemo, useState } from "react";

import {
  PieChartWithLegendsWidgetContainer,
  Header,
  ContentContainer,
  ChartContainer,
  LegendsContainer,
  Legend,
  Marker,
  Label,
  EmptyContainer,
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import EmptyText from "../../../components/common/EmptyText";
import Dropdown from "../../../components/common/Dropdown";

import { constructChartDataAndLegends, parseData } from "./helpers";

const PieChartWithLegendsWidget = ({
  config,
  data,
  uiConfig,
  filters,
  onTriggerLocalFilter,
}) => {
  const [selection, setSelection] = useState(null);

  const chartOptions = useMemo(() => {
    const parsedData = parseData(data, config, selection);
    const isEmptyData = parsedData.every((item) => !item.value);
    if (isEmptyData) return null;
    return constructChartDataAndLegends(parsedData, uiConfig);
  }, [data, config, selection]);

  const handleDropdownUpdate = (updatedDropdownValue) => {
    setSelection(updatedDropdownValue);
    if (!!onTriggerLocalFilter && config?.isTriggerLocalFilterRequired) {
      onTriggerLocalFilter({
        field: config?.pieChartUpdateFilter,
        value: updatedDropdownValue?.[config.optionIdKey || "name"],
      });
    }
  };

  useEffect(() => {
    if (!!config?.options?.length && !config?.isTriggerLocalFilterRequired) {
      setSelection((sel) => sel || config.options[0]);
    }
  }, [config?.options, config?.isTriggerLocalFilterRequired]);

  useEffect(() => {
    if (
      !!filters?.[config?.filterTargetKey1] &&
      !!config?.isTriggerLocalFilterRequired &&
      !!config?.options
    ) {
      const selectedFilterTarget = config?.options?.find(
        (obj) =>
          obj?.[config?.optionIdKey] === filters?.[config?.filterTargetKey1]
      );
      setSelection(selectedFilterTarget);
    }
  }, [
    filters?.[config?.filterTargetKey1],
    config?.options,
    config?.isTriggerLocalFilterRequired,
  ]);

  return (
    <PieChartWithLegendsWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {!!config?.optionSelection &&
          !!config?.options?.length &&
          !!chartOptions && (
            <Dropdown
              options={config?.options}
              idKey={config?.optionIdKey || "name"}
              valueKey={config?.optionValueKey || "name"}
              selected={selection}
              onChange={handleDropdownUpdate}
              customOptionsContainerStyle={{ width: "100%" }}
            />
          )}
      </Header>
      {!!chartOptions && !!data?.length && (
        <ContentContainer screenWidth={uiConfig?.width}>
          <ChartContainer>
            <Chart options={chartOptions?.options} />
          </ChartContainer>
          <LegendsContainer>
            {chartOptions?.legends &&
              chartOptions.legends.map((legend) => (
                <Legend key={legend.label}>
                  <Marker color={legend.color} />
                  <Label>{legend.label}</Label>
                </Legend>
              ))}
          </LegendsContainer>
        </ContentContainer>
      )}
      {(!data?.length || !chartOptions) && (
        <EmptyContainer>
          <EmptyText text="No data available" />
        </EmptyContainer>
      )}
    </PieChartWithLegendsWidgetContainer>
  );
};

export default PieChartWithLegendsWidget;
