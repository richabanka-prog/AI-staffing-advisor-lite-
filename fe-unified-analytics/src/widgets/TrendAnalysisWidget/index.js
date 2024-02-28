import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import Title from "../../components/common/Title";
import Dropdown from "../../components/common/Dropdown";
import EmptyText from "../../components/common/EmptyText";
import { Text } from "../../components/common/Title/styles";

import {
  constructChart,
  getDayDifference,
  getCurrentDateLegend,
  getPeriodCompareLegend,
} from "./helpers";
import {
  TrendsAnalysisContainer,
  EmptyContainer,
  HeaderLeft,
  HeaderRight,
  HeaderContainer,
  TextContainer,
  LegendParentContainer,
} from "./styles";
import { DEVICE_SIZES_PX } from "../../constants/AppConstants";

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
  uiConfig,
  onTriggerLocalFilter,
}) => {
  const [trendAnalysisOption, setTrendAnalysisOption] = useState(null);
  const [periodOption, setPeriodOption] = useState(null);

  const CUSTOM_OPTIONS_CONTAINER_STYLE = {
    ...(uiConfig &&
      uiConfig?.width < DEVICE_SIZES_PX.MOBILE && {
      width: "100%",
    }),
  };

  const onMetricChange = (option) => {
    setTrendAnalysisOption(option);
  };

  const onPeriodChange = (option) => {
    if (!!onTriggerLocalFilter) {
      setPeriodOption(option);
      onTriggerLocalFilter({
        field: config?.periodUpdateFilter,
        value: option.value,
      });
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
      });
      return options;
    }

    return null;
  }, [data, trendAnalysisOption, config, uiConfig]);

  useEffect(() => {
    if (config?.options?.metrics?.length && !trendAnalysisOption) {
      setTrendAnalysisOption(config?.options.metrics[0]);
    }
  }, [config?.options?.metrics, trendAnalysisOption]);

  useEffect(() => {
    if (config?.options?.period?.length && !periodOption && filters?.period) {
      const option = config.options.period?.find(
        (item) => item.value === filters.period
      );
      setPeriodOption(option);
    }
  }, [config?.options?.metrics, trendAnalysisOption]);

  return (
    <TrendsAnalysisContainer>
      <TextContainer>
        <HeaderContainer screenWidth={uiConfig?.width}>
          <HeaderLeft screenWidth={uiConfig?.width}>
            {config?.showTitle && <Title text={config?.title} />}
            {config?.optionSelection && (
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
                customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                style={
                  uiConfig?.width < DEVICE_SIZES_PX.MOBILE ? { zIndex: 3 } : {}
                }
              />
            )}
          </HeaderLeft>
          <HeaderRight screenWidth={uiConfig?.width}>
            <Text style={{ display: "block" }}>
              <LegendParentContainer screenWidth={uiConfig?.width}>
                {getCurrentDateLegend(filters, uiConfig)}
                {
                  !!config?.periodSelection && (
                    <Dropdown
                      options={config?.options?.period}
                      idKey="value"
                      valueKey="display"
                      displayFormatter={getPeriodCompareLegend}
                      selected={periodOption}
                      onChange={onPeriodChange}
                      dropdownButtonStyle={
                        uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                          ? DROPDOWN_BUTTON_STYLE
                          : {}
                      }
                      customOptionStyle={getCustomOptionStyle(uiConfig)}
                      style={
                        uiConfig?.width < DEVICE_SIZES_PX.MOBILE ? { zIndex: 2 } : {}
                      }
                    />
                  )
                }
              </LegendParentContainer>
            </Text>
            <Dropdown
              options={config?.options?.period}
              idKey="value"
              valueKey="display"
              displayFormatter={getPeriodCompareLegend}
              selected={periodOption}
              onChange={onPeriodChange}
              dropdownButtonStyle={
                uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                  ? DROPDOWN_BUTTON_STYLE
                  : {}
              }
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
              customOptionStyle={getCustomOptionStyle(uiConfig)}
              style={{ width: "100%" }}
            />
          </HeaderRight>
        </HeaderContainer>
        {!chartOptions && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )}
      </TextContainer>
      {!!chartOptions && (
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      )}
    </TrendsAnalysisContainer>
  );
};

export default TrendAnalysis;
