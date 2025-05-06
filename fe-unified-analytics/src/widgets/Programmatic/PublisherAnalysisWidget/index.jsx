import React, { useCallback, useEffect, useMemo, useState } from "react";

import {
  PublisherAnalysisContainer,
  Header,
  TitleContainer,
  Body,
  Footer,
  LegendText,
  LegendsContainer,
  LegendContainer,
  Legend,
  DetailedInsightsContainer,
} from "./styles";
import {
  constructChart,
  getLegends,
  parseData,
  generateCircles,
} from "./helpers";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import Tooltip from "../../../components/common/Tooltip";
import MultiSelectDropdown from "../../../components/common/MultiSelectDropdown";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import DetailedInsights from "../../../components/common/DetailedInsights";
import Chart from "../../../components/common/Chart";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { DASHBOARD_MAP, DEVICE_SIZES_PX, MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";
import { JOB_COMPENSATION_CONFIG_HOME } from "../../../configs/Programmatic/JobCompensation";
import { getCurrencyKey } from "../../../utils/helpers";

const CUSTOM_OPTION_STYLE = {
  width: "auto",
};

const DROPDOWN_BUTTON_STYLE = {
  width: "100%",
  marginTop: "1rem",
};

const MULTISELECT_DROPDOWN_MENU_STYLE = {
  marginTop: "0",
  zIndex: "3",
};

const MULTISELECT_OPTIONS_CONTAINER_STYLE = {
  maxHeight: "10rem",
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

const getInitialDropdownSelectedOptionValue = (data, config) => {
  if (!data) {
    return null;
  }

  const initialDropdownOption = data?.[0]?.[config?.dimensionKey]?.value;

  return initialDropdownOption;
};

const PublisherAnalysisWidget = ({
  data,
  config,
  onViewMore,
  filter,
  uiConfig,
  onDownload
}) => {
  const [compareOption, setCompareOption] = useState(null);

  const [initialDropdownSelectedOption, setInitialDropdownSelectedOption] =
    useState(getInitialDropdownSelectedOptionValue(data, config));

  const currencyKey = getCurrencyKey(data);

  const MULTISELECT_DROPDOWN_BUTTON_STYLE = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "1rem",
    backgroundColor: "#ffffff",
    padding: "0.5rem 1rem",
    border: "1px solid rgba(0, 0, 0, 0.12)",
    borderRadius: "0.3rem",
    color: "#374151",
    fontSize: "0.9rem",
    fontWeight: "500",
    cursor: "pointer",
    ...(uiConfig?.width < DEVICE_SIZES_PX.MOBILE && {
      width: "100%",
    }),
  };

  useEffect(() => {
    if (config?.options?.length && !compareOption) {
      setCompareOption(config?.options[0]);
    }
  }, [config?.options, compareOption]);

  useEffect(() => {
    if (!!data?.length && !!filter && !initialDropdownSelectedOption) {
      setInitialDropdownSelectedOption(
        getInitialDropdownSelectedOptionValue(data, config)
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

        const valueKey1 = config.jobCountKey;
        const valueKey2 = compareOption.key;
        const display1 = initialDropdownSelectedOption;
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
    if (!text) {
      return "";
    }
    return text;
  }, []);

  return (
    <PublisherAnalysisContainer>
      <Header>
        <TitleContainer>
          {
            !!config?.showTitle && <Title text={config?.title} />
          }
          {
            (!!config?.isInitialDropdown && !!data?.length) && (
              <MultiSelectDropdown
                title={filter}
                options={getInitialDropdownOptions(data, config)}
                selected={initialDropdownSelectedOption}
                activeDropdown={true}
                onChange={(option) => {
                  setInitialDropdownSelectedOption(option);
                  onTrackMixPanelEvent(
                    "Compensation Performance Action",
                    {
                      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: JOB_COMPENSATION_CONFIG_HOME?.viewMorePageTitle,
                      "Screen name": config?.screenName || "Programmatic Analytics",
                      "Category Selected": option,
                      "Metric Selected": compareOption?.display
                    }
                  );
                }}
                placeholder={`Search by ${filter.toLowerCase()}`}
                dropdownButtonStyle={MULTISELECT_DROPDOWN_BUTTON_STYLE}
                dropdownMenuStyle={MULTISELECT_DROPDOWN_MENU_STYLE}
                customOptionsContainerStyle={
                  MULTISELECT_OPTIONS_CONTAINER_STYLE
                }
                idKey="value"
              />
            )}
          {
            (!!config?.optionSelection) && (
              <Dropdown
                options={config?.options}
                idKey="label"
                valueKey="label"
                selected={compareOption}
                onChange={(option) => {
                  setCompareOption(option);
                  onTrackMixPanelEvent(
                    "Compensation Performance Action",
                    {
                      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: JOB_COMPENSATION_CONFIG_HOME?.viewMorePageTitle,
                      "Screen name": config?.screenName || "Programmatic Analytics",
                      "Category Selected": initialDropdownSelectedOption,
                      "Metric Selected": option?.display
                    }
                  );
                }}
                customOptionStyle={CUSTOM_OPTION_STYLE}
                className="Publisher__dropdown"
                dropdownButtonStyle={
                  uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                    ? DROPDOWN_BUTTON_STYLE
                    : {}
                }
              />
            )
          }
        </TitleContainer>
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
        {
          (!!chartOptions?.legends?.length) && (
            <LegendsContainer
              screenWidth={uiConfig?.width}
              isViewMore={!config?.viewMore}
            >
              {
                chartOptions?.options &&
                chartOptions?.legends?.map((legend) => (
                  <LegendContainer
                    key={legend.name}
                    screenWidth={uiConfig?.width}
                    isViewMore={!config?.viewMore}
                  >
                    <Legend color={legend.color} />
                    <Tooltip
                      text={legend.name}
                      style={{
                        width:
                          uiConfig?.width <= DEVICE_SIZES_PX.MOBILE
                            ? "6rem"
                            : "auto",
                      }}
                    >
                      <LegendText screenWidth={uiConfig?.width}>
                        {getTrimmedText(config, legend.name)}
                      </LegendText>
                    </Tooltip>
                  </LegendContainer>
                ))
              }
            </LegendsContainer>
          )
        }
        {
          (chartOptions?.options && !!chartOptions?.circles?.length) && (
            <div className="chart-container">
              {
                !!chartOptions && <Chart options={chartOptions.options} />
              }
              {
                chartOptions?.options && chartOptions?.circles?.map((item) => item)
              }
            </div>
          )
        }
        {
          !chartOptions?.options && <WidgetEmptyState />
        }
      </Body>
      <Footer>
        {
          (!!config?.viewMore && !!chartOptions?.options) && (
            <DetailedInsightsContainer
              screenWidth={uiConfig?.width}
              onClick={() =>
                onViewMore(
                  DASHBOARD_MAP[config?.viewMoreDbKey]?.dashboardKey,
                  uiConfig
                )
              }
            >
              <DetailedInsights />
            </DetailedInsightsContainer>
          )}
      </Footer>
    </PublisherAnalysisContainer>
  );
};

export default PublisherAnalysisWidget;
