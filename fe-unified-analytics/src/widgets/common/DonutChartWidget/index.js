import React, { useEffect, useMemo, useState } from "react";

import {
  DonutChartWidgetContainer,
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
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { getCurrencyKey, getDropdownOptionsStyles } from "../../../utils/helpers";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const DonutChartWidget = ({
  config,
  data,
  uiConfig,
  filters,
  onTriggerLocalFilter,
}) => {
  const [selection, setSelection] = useState(null);

  const parsedData = parseData(data, config, selection);
  const isEmptyData = parsedData?.every((item) => !item.value);

  const chartOptions = useMemo(() => {
    const currencyKey = getCurrencyKey(data)
    return constructChartDataAndLegends(parsedData, currencyKey, config, uiConfig);
  }, [data, config, uiConfig]);

  const handleDropdownUpdate = (updatedDropdownValue) => {
    setSelection(updatedDropdownValue);
    if (!!onTriggerLocalFilter && config?.isTriggerLocalFilterRequired) {
      onTriggerLocalFilter({
        field: config?.donutChartUpdateFilter,
        value: updatedDropdownValue?.[config.optionIdKey || "name"],
      });
      onTrackMixPanelEvent(
        "Donut chart Option Selected",
        {
          [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
          "Screen name": "Career site",
          "Option Selected": updatedDropdownValue?.[config.optionIdKey || "name"]
        }
      );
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

  const orientation = config?.orientation || "horizontal"

  return (
    <DonutChartWidgetContainer>
      <Header screenWidth={uiConfig?.width}>
        {!!config?.showTitle && <Title text={config?.title || ""} />}
        {!!config?.optionSelection &&
          !!config?.options?.length && (
            <Dropdown
              options={config?.options}
              idKey={config?.optionIdKey || "name"}
              valueKey={config?.optionValueKey || "name"}
              selected={selection}
              onChange={handleDropdownUpdate}
              {...getDropdownOptionsStyles(uiConfig)}
            />
          )}
      </Header>
      {!!chartOptions && !!data?.length && !isEmptyData && (
        <ContentContainer screenWidth={uiConfig?.width} orientation={orientation}>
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
      {(!data?.length || !chartOptions || isEmptyData) && (
        <EmptyContainer>
          <EmptyText text="No data available" />
        </EmptyContainer>
      )}
    </DonutChartWidgetContainer>
  );
};

export default DonutChartWidget;
