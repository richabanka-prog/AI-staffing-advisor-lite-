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
      color: item.color,
      label: item.name,
    }));
  }, [parsedData, config]);

  const orientation = config?.orientation || "horizontal"

  return (
    <DonutChartWidgetContainer isEmpty={!data?.length || !chartOptions || isEmptyData}>
      <Header>
        {
          !!config?.showTitle && <Title text={config?.title || ""} />
        }
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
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
              <LegendsContainer>
                {!!legends?.length &&
                  legends.map((legend) => (
                    <Legend key={legend.label}>
                      <Marker color={legend.color} />
                      <Label>{legend.label}</Label>
                    </Legend>
                  ))}
              </LegendsContainer>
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
