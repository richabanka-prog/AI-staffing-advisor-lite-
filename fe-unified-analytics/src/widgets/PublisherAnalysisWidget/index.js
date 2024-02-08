import React, { useCallback, useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import variablePie from "highcharts/modules/variable-pie";
import HighchartsReact from "highcharts-react-official";

import {
  PublisherAnalysisContainer,
  TextContainer,
  HeaderContainer,
  EmptyContainer,
  Text,
  ChartContainer,
  Filters,
  LegendsContainer,
  LegendContainer,
  Legend,
  Link,
} from "./styles";
import {
  constructChart,
  getLegends,
  parseData,
  generateCircles,
  getCurrencyKey,
} from "./helpers";

import Title from "../../components/common/Title";
import Dropdown from "../../components/common/Dropdown";
import Tooltip from "../../components/common/Tooltip";
import EmptyText from "../../components/common/EmptyText";

import { DASHBOARD_MAP, DEVICE_SIZES_PX } from "../../constants/AppConstants";
import DetailedInsights from "../../components/common/DetailedInsights";

variablePie(Highcharts);

const CUSTOM_OPTION_STYLE = {
  width: "auto",
};

const DROPDOWN_BUTTON_STYLE = {
  width: "100%",
  marginTop: "1rem",
};

const getInitialDropdownOptions = (data, config) => {
  if (!data) {
    return [];
  }

  const dimensionOptions = data.map((dataObj) => ({
    label: dataObj[config?.dimensionKey]?.value,
    value: dataObj[config?.dimensionKey]?.value,
  }));

  return dimensionOptions;
};

const getInitialDropdownSelectedOption = (data, config) => {
  if (!data) {
    return null;
  }

  const initialDropdownOption = {
    value: data?.[0]?.[config?.dimensionKey]?.value,
    label: data?.[0]?.[config?.dimensionKey]?.value,
  };

  return initialDropdownOption;
};

const PublisherAnalysisWidget = ({
  data,
  config,
  onViewMore,
  filter,
  uiConfig,
}) => {
  const [compareOption, setCompareOption] = useState(null);

  const [initialDropdownSelectedOption, setInitialDropdownSelectedOption] =
    useState(getInitialDropdownSelectedOption(data, config));

  const currencyKey = getCurrencyKey(data);

  useEffect(() => {
    if (config?.options?.length && !compareOption) {
      setCompareOption(config?.options[0]);
    }
  }, [config?.options, compareOption]);

  useEffect(() => {
    if (!!data?.length && !!filter && !initialDropdownSelectedOption) {
      setInitialDropdownSelectedOption(
        getInitialDropdownSelectedOption(data, config)
      );
    }
  }, [config, data, filter, initialDropdownSelectedOption]);

  const chartOptions = useMemo(() => {
    if (!data || data?.length === 0) {
      return null;
    }

    if (config?.isJobPerformancePieChart) {
      if (!!data?.length && compareOption && !!config) {
        if (!initialDropdownSelectedOption) {
          return null;
        }

        const valueKey1 = "dimensionValue";
        const valueKey2 = compareOption.key;
        const display1 = initialDropdownSelectedOption?.label;
        const display2 = compareOption.display;
        const parsedData = parseData(
          data,
          valueKey2,
          config,
          initialDropdownSelectedOption
        );

        const circles = generateCircles(
          parsedData,
          valueKey2,
          currencyKey,
          uiConfig,
          config
        );
        const legends = getLegends(
          data,
          config.publisherTargetKey,
          "value",
          valueKey1,
          config
        );
        const options = constructChart(
          config,
          parsedData,
          display1,
          display2,
          valueKey1,
          valueKey2,
          config.publisherTargetKey,
          currencyKey,
          uiConfig,
          legends
        );

        return { options, circles, legends };
      }
    } else {
      if (!!data?.length && compareOption && !!config) {
        const [valueKey1, valueKey2] = compareOption.keys;
        const [display1, display2] = compareOption.display;
        const parsedData = parseData(data, valueKey1);

        const options = constructChart(
          config,
          parsedData,
          display1,
          display2,
          valueKey1,
          valueKey2,
          config.publisherTargetKey,
          currencyKey,
          uiConfig
        );
        const circles = generateCircles(
          parsedData,
          valueKey2,
          currencyKey,
          uiConfig,
          config
        );
        const legends = getLegends(
          data,
          config.publisherTargetKey,
          "value",
          valueKey1,
          config
        );
        return { options, circles, legends };
      }
    }

    return null;
  }, [
    config,
    data,
    compareOption,
    initialDropdownSelectedOption,
    currencyKey,
    uiConfig,
  ]);

  const getTrimmedText = useCallback((config, text) => {
    if (!config?.viewMore) {
      return text;
    }

    if (text) {
      return text.length > 20 ? `${text.substring(0, 20).trim()}...` : text;
    }
    return "";
  }, []);

  return (
    <PublisherAnalysisContainer>
      <TextContainer>
        <HeaderContainer screenWidth={uiConfig?.width}>
          {!config?.isInitialDropdown && (
            <Filters screenWidth={uiConfig?.width}>
              {!!config?.showTitle && <Title text={config?.title} />}
              {!!config?.optionSelection && (
                <Dropdown
                  options={config?.options}
                  idKey="label"
                  valueKey="label"
                  selected={compareOption}
                  onChange={(option) => setCompareOption(option)}
                  customOptionStyle={CUSTOM_OPTION_STYLE}
                  className="Publisher__dropdown"
                  dropdownButtonStyle={
                    uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                      ? DROPDOWN_BUTTON_STYLE
                      : {}
                  }
                />
              )}
            </Filters>
          )}
          {!!config?.isInitialDropdown && (
            <div>
              {!!config?.showTitle && <Title text={config?.title} />}
              <Filters
                screenWidth={uiConfig?.width}
                style={{ marginTop: "1rem" }}
              >
                {!!data && !!data?.length && (
                  <Dropdown
                    options={getInitialDropdownOptions(data, config)}
                    idKey="label"
                    valueKey="label"
                    selected={initialDropdownSelectedOption}
                    onChange={(option) =>
                      setInitialDropdownSelectedOption(option)
                    }
                    customOptionStyle={CUSTOM_OPTION_STYLE}
                    className="Initial__dropdown"
                    dropdownButtonStyle={
                      uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                        ? DROPDOWN_BUTTON_STYLE
                        : {}
                    }
                    style={
                      !config.viewMore &&
                      uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                        ? { zIndex: 3 }
                        : {}
                    }
                  />
                )}
                {!!config?.optionSelection && !!chartOptions?.options && (
                  <Dropdown
                    options={config?.options}
                    idKey="label"
                    valueKey="label"
                    selected={compareOption}
                    onChange={(option) => setCompareOption(option)}
                    customOptionStyle={CUSTOM_OPTION_STYLE}
                    className="Publisher__dropdown"
                    dropdownButtonStyle={
                      uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                        ? DROPDOWN_BUTTON_STYLE
                        : {}
                    }
                  />
                )}
              </Filters>
            </div>
          )}
          {!!config?.viewMore && !!chartOptions?.options && (
            <Link
              screenWidth={uiConfig?.width}
              onClick={() =>
                onViewMore(
                  DASHBOARD_MAP[config?.viewMoreDbKey]?.dashboardKey,
                  uiConfig
                )
              }
            >
              <DetailedInsights />
            </Link>
          )}
        </HeaderContainer>
        {!chartOptions?.options && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )}
      </TextContainer>
      <ChartContainer
        screenWidth={uiConfig?.width}
        isViewMore={!config?.viewMore}
      >
        <LegendsContainer
          screenWidth={uiConfig?.width}
          isViewMore={!config?.viewMore}
        >
          {chartOptions?.options &&
            chartOptions?.legends?.map((legend) => (
              <LegendContainer
                key={legend.name}
                screenWidth={uiConfig?.width}
                isViewMore={!config?.viewMore}
              >
                <Legend color={legend.color} />
                <Tooltip text={legend.name} style={{ width: uiConfig?.width <= DEVICE_SIZES_PX.MOBILE ? '7rem' : 'auto' }}>
                  <Text screenWidth={uiConfig?.width}>{getTrimmedText(config, legend.name)}</Text>
                </Tooltip>
              </LegendContainer>
            ))}
        </LegendsContainer>
        <div className="chart-container">
          {!!chartOptions && (
            <HighchartsReact
              highcharts={Highcharts}
              options={chartOptions.options}
            />
          )}
          {chartOptions?.options && chartOptions?.circles?.map((item) => item)}
        </div>
      </ChartContainer>
    </PublisherAnalysisContainer>
  );
};

export default PublisherAnalysisWidget;
