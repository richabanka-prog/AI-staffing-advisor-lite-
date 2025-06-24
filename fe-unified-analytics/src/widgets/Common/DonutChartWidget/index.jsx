import React, { useEffect, useMemo, useState } from "react";

import {
  DonutChartWidgetContainer,
  Header,
  TitleContainer,
  ContentContainer,
  ChartContainer,
  LegendsContainer,
  Legend,
  Marker,
  Label,
  Value,
  LegendContent,
} from "./styles";

import Title from "../../../components/common/Title";
import Chart from "../../../components/common/Chart";
import Dropdown from "../../../components/common/Dropdown";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import { constructChartDataAndLegends, getLegendValueAndPercentage, parseData } from "./helpers";
import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { getCurrencyKey, getDropdownOptionsStyles } from "../../../utils/helpers";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";
import Download from "../../../components/common/WidgetDownload";

const DonutChartWidget = ({
  config,
  data,
  filters,
  uiConfig,
  onDownload,
  onTriggerLocalFilter,
}) => {
  const [selections, setSelections] = useState({});

  const filterOptions = useMemo(() => {
    if (!!config?.filters?.length) {
      const options = config.filters.reduce((acc, item) => {
        let opt = [];
        if (!!item?.getOptionsFromFilters) {
          opt = parseOptions(filters[item.optionsTargetKey], item);
        } else if (item?.options?.length) {
          opt = item.options;
        }
        return {
          ...acc,
          [item.name]: opt
        };
      }, {});
      return options;
    }
    return {};
  }, [config, filters]);

  const parsedData = parseData(data, config, selections);
  const isEmptyData = parsedData?.every((item) => !item.value);

  const chartOptions = useMemo(() => {
    const currencyKey = getCurrencyKey(data)
    const metricFilter = selections?.metricFilters;
    return constructChartDataAndLegends(parsedData, currencyKey, config, uiConfig, metricFilter);
  }, [data, config, uiConfig, selections]);

  const handleFilterChange = (opt, filter) => {
    if (!filter?.isTrigger) {
      setSelections({ ...selections, [filter?.name]: opt });
    } else if (!!onTriggerLocalFilter) {
      onTriggerLocalFilter({
        field: filter?.updateKey,
        value: opt[filter.optionIdKey],
      });
      onTrackMixPanelEvent(
        "Donut chart Option Selected",
        {
          [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
          "Screen name": "Social Analytics",
          "Option Selected": opt?.[config.optionIdKey || "name"]
        }
      );
    }
  };

  useEffect(() => {
    if (!!config) {
      if (!!config?.filters?.length && !!Object.keys(filterOptions)?.length) {
        setSelections(prevSelections => {
          const selections = config.filters.reduce((acc, item) => {
            if (!!item?.isTrigger) {
              acc[item.name] = filterOptions[item.name]?.find(opt => opt.key === filters?.[item.name]) || filterOptions[item.name][0];
            } else if (!prevSelections?.[item.name]) {
              acc[item.name] = filterOptions[item.name][0];
            }
            return acc;
          }, {});
          return {
            ...prevSelections,
            ...selections
          };
        });
      }
    }
  }, [config, filters, filterOptions]);

  const orientation = config?.orientation || "horizontal"

  return (
    <DonutChartWidgetContainer isEmpty={!data?.length || !chartOptions || isEmptyData}>
      <Header screenWidth={uiConfig?.width}>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config?.title || ""} />}
          {!!config?.optionSelection && (
            !!config?.filters?.length && config.filters.map(item => (
              <Dropdown
                key={item.name}
                options={item?.options || []}
                idKey={item?.optionIdKey || "display"}
                valueKey={item?.optionValueKey || "display"}
                selected={selections?.[item?.name]}
                onChange={(opt) => handleFilterChange(opt, item)}
                customOptionsContainerStyle={{ width: "100%" }}
              />
            )
            ))}
        </TitleContainer>
        {
          !!onDownload && (
            <Download onDownload={onDownload} />
          )
        }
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
                  <LegendContent>
                    <Label>{legend.label}</Label>
                    <span>-</span>
                    <Value>{getLegendValueAndPercentage(data, legend, config, selections?.metricFilters)}</Value>
                  </LegendContent>
                </Legend>
              ))}
          </LegendsContainer>
        </ContentContainer>
      )}
      {(!data?.length || !chartOptions || isEmptyData) && (
        <WidgetEmptyState />
      )}
    </DonutChartWidgetContainer>
  );
};

export default DonutChartWidget;