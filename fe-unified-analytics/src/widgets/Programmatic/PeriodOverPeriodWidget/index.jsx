import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import { Text } from "../../../components/common/Title/styles";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";

import {
  constructChart,
  getDayDifference,
  getCurrentDateLegend,
  getPeriodCompareLegend,
  TIME_OPTIONS,
  getCacheTableValue,
} from "./helpers";
import {
  TrendsAnalysisContainer,
  HeaderLeft,
  HeaderRight,
  HeaderContainer,
  TextContainer,
  LegendParentContainer,
} from "./styles";
import {
  DEVICE_SIZES_PX,
  MIXPANEL_ATTRIBUTES_KEY,
} from "../../../constants/AppConstants";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const DROPDOWN_BUTTON_STYLE = {
  width: "100%",
  marginTop: "1rem",
};

const getCustomOptionStyle = (uiConfig) => {
  if (uiConfig?.width > DEVICE_SIZES_PX.MOBILE) {
    return { minWidth: "100%" };
  }
  return {
    maxWidth: "8rem",
  };
};

const TrendAnalysis = ({
  data,
  config,
  filters,
  triggerFilters,
  uiConfig,
  onTriggerLocalFilter,
}) => {
  const [trendAnalysisOption, setTrendAnalysisOption] = useState(null);
  const [periodOption, setPeriodOption] = useState(null);
  const [timeFilter, setTimeFilter] = useState(null)

  const onMetricChange = (option) => {
    setTrendAnalysisOption(option);
    onTrackMixPanelEvent("Period Over Period Comparison Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      "Screen name": config?.screenName || "Programmatic Analytics",
      "Option Selected": option?.display,
    });
  };

  const onPeriodChange = (option) => {
    setPeriodOption(option);
    const cacheTableValue = getCacheTableValue(option, filters, config);
    onTrackMixPanelEvent("Period Over Period Comparison Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      "Screen name": config?.screenName || "Programmatic Analytics",
      "Option Selected": option?.display,
    });

    if (!!onTriggerLocalFilter) {
      onTriggerLocalFilter([
        {
          field: config?.periodUpdateFilter,
          value: option.value,
        },
        {
          field: config?.periodCacheTableKey,
          value: cacheTableValue,
        }
      ])
    }
  };

  const chartOptions = useMemo(() => {
    if (data?.length && trendAnalysisOption?.key && !!config) {
      const key = trendAnalysisOption.key;
      const displayKey = trendAnalysisOption.display;
      const daysDifference = getDayDifference(filters?.date);
      const options = constructChart({
        data,
        key,
        displayKey: displayKey,
        daysDifference,
        config,
        uiConfig,
        timeFilter,
        weekStartDay: filters?.weekStartDay,
      });
      return options;
    }

    return null;
  }, [data, trendAnalysisOption, config, uiConfig, timeFilter, filters]);

  useEffect(() => {
    if (config?.options?.metrics?.length && !trendAnalysisOption) {
      setTrendAnalysisOption(config?.options.metrics[0]);
    }
  }, [config?.options?.metrics, trendAnalysisOption]);

  useEffect(() => {
    if (config?.options?.period?.length && filters?.period) {
      const option = config.options.period?.find(
        (item) => item.value === filters.period
      );
      setPeriodOption(option);
    }
  }, [config?.options?.period, filters]);

  useEffect(() => {
    if (!!config?.timeFilter && !!triggerFilters?.timeFilter) {
      setTimeFilter(TIME_OPTIONS.find(item => item.key === triggerFilters.timeFilter))
    }
  }, [config?.timeFilter, triggerFilters?.timeFilter])

  return (
    <TrendsAnalysisContainer>
      <TextContainer>
        <HeaderContainer screenWidth={uiConfig?.width}>
          <HeaderLeft screenWidth={uiConfig?.width}>
            {config?.showTitle && <Title text={config?.title} />}
            {
              config?.optionSelection && (
                <Dropdown
                  options={config?.options?.metrics}
                  idKey="key"
                  valueKey="display"
                  selected={trendAnalysisOption}
                  onChange={onMetricChange}
                  dropdownButtonStyle={
                    uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                      ? DROPDOWN_BUTTON_STYLE
                      : {}
                  }
                  style={
                    uiConfig?.width < DEVICE_SIZES_PX.MOBILE ? { zIndex: 3 } : {}
                  }
                  uiConfig={uiConfig}
                />
              )
            }
            {
              !!config?.timeFilter && (
                <Dropdown
                  idKey="display"
                  valueKey="display"
                  options={TIME_OPTIONS}
                  selected={timeFilter}
                  onChange={(option) => {
                    if (!!onTriggerLocalFilter) {
                      onTriggerLocalFilter({
                        field: config?.timeFilterUpdateKey,
                        value: option.key,
                      })
                    }
                    if (!!option) {
                      onTrackMixPanelEvent("Period over period widget time Option Selected", {
                        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
                        "Screen name": config?.screenName || "Programmatic Analytics",
                        "Selection Made": option?.key,
                      });
                    }
                  }}
                  customOptionsContainerStyle={
                    uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                      ? {
                        right: 0,
                      }
                      : {}
                  }
                  dropdownButtonStyle={
                    uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                      ? DROPDOWN_BUTTON_STYLE
                      : {}
                  }
                />
              )
            }
          </HeaderLeft>
          <HeaderRight screenWidth={uiConfig?.width}>
            <Text style={{ display: "block" }}>
              <LegendParentContainer screenWidth={uiConfig?.width}>
                {getCurrentDateLegend(filters, uiConfig)}
                {!!config?.periodSelection && (
                  <Dropdown
                    options={config?.options?.period}
                    idKey="value"
                    valueKey="display"
                    displayFormatter={(periodFilter) =>
                      getPeriodCompareLegend(periodFilter, uiConfig)
                    }
                    selected={periodOption}
                    onChange={onPeriodChange}
                    dropdownButtonStyle={
                      uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                        ? DROPDOWN_BUTTON_STYLE
                        : {}
                    }
                    customOptionStyle={getCustomOptionStyle(uiConfig)}
                    style={
                      uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                        ? { zIndex: 2 }
                        : {}
                    }
                    uiConfig={uiConfig}
                  />
                )}
              </LegendParentContainer>
            </Text>
          </HeaderRight>
        </HeaderContainer>
      </TextContainer>
      {!chartOptions && (
        <WidgetEmptyState />
      )}
      {!!chartOptions && (
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      )}
    </TrendsAnalysisContainer>
  );
};

export default TrendAnalysis;
