import React, { useMemo, useState } from "react";

import {
  PieChartWithLegendsWidgetContainer,
  Header,
  ContentContainer,
  ChartContainer,
  LegendsContainer,
  Legend,
  Marker,
  Label,
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import EmptyText from "../../../components/common/EmptyText";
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
  const [selectedDropdownValue, setSelectedDropdownValue] = useState(null);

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

  return (
    <PieChartWithLegendsWidgetContainer>
      <Header>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {!!config?.optionSelection && (
          <Dropdown
            options={config?.options || []}
            idKey="name"
            valueKey="name"
            selected={selectedDropdownValue}
            onChange={handleDropdownUpdate}
            customOptionsContainerStyle={{ width: "100%" }}
          />
        )}
      </Header>
      {!!chartOptions && !!data.length ? (
        <ContentContainer screenWidth={uiConfig?.width}>
          <ChartContainer>
            <Chart options={chartOptions?.options} />
          </ChartContainer>
          <LegendsContainer>
            {chartOptions?.legends &&
              chartOptions.legends.map((legend, index) => (
                <Legend key={index}>
                  <Marker color={legend.color} />
                  <Label>{legend.label}</Label>
                </Legend>
              ))}
          </LegendsContainer>
        </ContentContainer>
      ) : (
        <EmptyText
          text="No data available"
          style={{
            color: "var(--Plain-Gray-400, #9FA6B2)",
            textAlign: "center",
            fontSize: "0.9rem",
            fontWeight: 500,
            position: "absolute",
            top: "50%",
            width: "-webkit-fill-available",
          }}
        />
      )}
    </PieChartWithLegendsWidgetContainer>
  );
};

export default PieChartWithLegendsWidget;
