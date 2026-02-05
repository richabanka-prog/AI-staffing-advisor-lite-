import { useMemo } from "react";

import {
  DonutChartWidgetContainer,
  Header,
  Body,
  ChartContainer,
  LegendsContainer,
  Legend,
  Marker,
  Label,
  LegendContent,
  Value,
  CustomLegendsContainer,
  CustomLegend,
  CustomMarker,
  CustomLegendLabel,
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { constructChart, parseData } from "./helpers";
import { getCurrencyKey } from "../../../utils/helpers";

const DonutChartWidget = ({
  data,
  config,
  onDownload
}) => {
  const parsedData = parseData({ data, config });
  const isEmptyData = parsedData?.every((item) => !item.value);

  const chartOptions = useMemo(() => {
    const currencyKey = getCurrencyKey(data)
    return constructChart({ data: parsedData, config, currencyKey });
  }, [data, config]);

  const legends = useMemo(() => {
    if (!parsedData?.length || !config) return [];
    return parsedData.map((item) => ({
      value: item.value,
      color: item.color,
      label: item.name,
      legendLabel: item.legendLabel,
      percentage: item.percentage,
    }));
  }, [parsedData, config]);

  const orientation = config?.orientation || "horizontal"

  return (
    <DonutChartWidgetContainer isEmpty={!data?.length || !chartOptions || isEmptyData}>
      <Header>
        <Title text={config?.title || ""} />
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} style={{ alignSelf: "flex-end" }} />
          )
        }
      </Header>
      <Body orientation={orientation}>
        {
          !!chartOptions && !!data?.length && !isEmptyData && (
            <>
              <ChartContainer>
                <Chart options={chartOptions} />
              </ChartContainer>
              {
                (!!legends?.length && !!config?.customLegends) && (
                  <CustomLegendsContainer>
                    {
                      legends.map((legend) => (
                        <CustomLegend key={legend.label}>
                          <CustomMarker color={legend.color} />
                          <LegendContent>
                            <Value>{legend.value} ({legend.percentage}%)</Value>
                            <CustomLegendLabel>{legend.legendLabel}</CustomLegendLabel>
                          </LegendContent>
                        </CustomLegend>
                      ))
                    }
                  </CustomLegendsContainer>
                )
              }
              {
                (!!legends?.length && !config?.customLegends) && (
                  <LegendsContainer>
                    {
                      legends.map((legend) => (
                        <Legend key={legend.label}>
                          <Marker color={legend.color} />
                          <Label>{legend.label}</Label>
                        </Legend>
                      ))
                    }
                  </LegendsContainer>
                )
              }
            </>
          )
        }
        {
          (!data?.length || !chartOptions || isEmptyData) && (
            <WidgetEmptyState />
          )
        }
      </Body >
    </DonutChartWidgetContainer >
  );
};

export default DonutChartWidget;
