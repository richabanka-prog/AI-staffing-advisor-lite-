import React, { useEffect, useMemo, useState } from "react";

import {
  PeriodOverPeriodWidgetContainer,
  Header,
  TitleContainer,
  LegendsContainer,
  Body,
} from "./styles";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Chart from "../../../components/common/Chart";
import WidgetDownload from "../../../components/common/WidgetDownload";

import {
  constructChart,
  getDayDifference,
  getCurrentDateLegend,
  getPeriodCompareLegend,
  TIME_OPTIONS,
  getCacheTableValue,
} from "./helpers";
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

const PeriodOverPeriodWidget = ({
  data,
  config,
  filters,
  triggerFilters,
  uiConfig,
  onTriggerLocalFilter,
  onDownload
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
  }, [data,
    trendAnalysisOption,
    config,
    uiConfig,
    timeFilter,
    filters?.date,
    filters?.weekStartDay
  ]);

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
  }, [config?.options?.period, filters?.period]);

  useEffect(() => {
    if (!!config?.timeFilter && !!triggerFilters?.timeFilter) {
      setTimeFilter(TIME_OPTIONS.find(item => item.key === triggerFilters.timeFilter))
    }
  }, [config?.timeFilter, triggerFilters?.timeFilter])

  return (
    <PeriodOverPeriodWidgetContainer>
      <Header>
        <TitleContainer>
          {
            config?.showTitle && <Title text={config?.title} />
          }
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
        </TitleContainer>
        <LegendsContainer>
          {
            getCurrentDateLegend(filters, uiConfig)
          }
          {
            !!config?.periodSelection && (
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
            )
          }
          {
            (!!onDownload) && (
              <WidgetDownload onDownload={onDownload} />
            )
          }
        </LegendsContainer>
      </Header>
      <Body>
        {
          !chartOptions && <WidgetEmptyState />
        }
        {
          !!chartOptions && <Chart options={chartOptions} />
        }
      </Body>
    </PeriodOverPeriodWidgetContainer>
  );
};

export default PeriodOverPeriodWidget;
