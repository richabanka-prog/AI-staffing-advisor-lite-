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
  EmptyContainer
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
    const parsedData = parseData(data, config);
    return constructChartDataAndLegends(parsedData, uiConfig);
  }, [data, config]);

  const handleDropdownUpdate = (updatedDropdownValue) => {
    setSelectedDropdownValue(updatedDropdownValue);
    if (!!onTriggerLocalFilter) {
      onTriggerLocalFilter({
        field: config?.campaignUpdateFilter,
        value: updatedDropdownValue?.["name"],
      });
    }
  };
  useEffect(() => {
    if (!!config?.options?.length) {
      setSelection(sel => sel || config.options[0]);
    }
  }, [config?.options]);

  return (
    <PieChartWithLegendsWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {
          (!!config?.optionSelection && !!config?.options?.length) && (
            <Dropdown
              options={config?.options}
              idKey="display"
              valueKey="display"
              selected={selection}
              onChange={handleDropdownUpdate}
              customOptionsContainerStyle={{ width: "100%" }}
            />
          )
        }
      </Header>
      {
        (!!chartOptions && !!data.length) && (
          <ContentContainer screenWidth={uiConfig?.width}>
            <ChartContainer>
              <Chart options={chartOptions?.options} />
            </ChartContainer>
            <LegendsContainer>
              {
                chartOptions?.legends &&
                chartOptions.legends.map((legend) => (
                  <Legend key={legend.label}>
                    <Marker color={legend.color} />
                    <Label>{legend.label}</Label>
                  </Legend>
                ))
              }
            </LegendsContainer>
          </ContentContainer>
        )
      }
      {
        !data.length && (
          <EmptyContainer>
            <EmptyText text="No data available" />
          </EmptyContainer>
        )
      }
    </PieChartWithLegendsWidgetContainer>
  );
};

export default PieChartWithLegendsWidget;
