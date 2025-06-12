import React, { useCallback, useEffect, useMemo, useState } from "react";

import {
  PublisherAnalysisContainer,
  Header,
  TitleContainer,
  DropdownContainer,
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
  getInitialDropdownOptions,
  getInitialDropdownSelectedOptionValue,
  CUSTOM_OPTION_STYLE,
  MULTISELECT_DROPDOWN_BUTTON_STYLE,
  MULTISELECT_DROPDOWN_MENU_STYLE,
  MULTISELECT_OPTIONS_CONTAINER_STYLE,
  normalizeData,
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

const PublisherAnalysisWidget = ({
  data,
  config,
  onDetailedInisights,
  filters,
  uiConfig,
  onDownload
}) => {
  const [compareOption, setCompareOption] = useState(null);
  const [initialDropdownSelectedOption, setInitialDropdownSelectedOption] = useState("");

  const currencyKey = getCurrencyKey(data);

  const parsedData = useMemo(() => {
    return normalizeData(data, config, filters)
  }, [data, config, filters?.metric])

  useEffect(() => {
    if (config?.options?.length && !compareOption) {
      setCompareOption(config?.options[0]);
    }
  }, [config?.options, compareOption]);

  useEffect(() => {
    if (!!parsedData?.length && !!filters?.metric) {
      setInitialDropdownSelectedOption(
        getInitialDropdownSelectedOptionValue(parsedData, filters)
      );
    }
  }, [parsedData, filters?.metric]);

  const chartOptions = useMemo(() => {
    if (!parsedData || parsedData?.length === 0) {
      return null;
    }

    if (config?.isJobPerformancePieChart) {
      if (!!parsedData?.length && compareOption && !!config) {
        if (!initialDropdownSelectedOption) {
          return null;
        }

        const valueKey1 = config.jobCountKey;
        const valueKey2 = compareOption.key;
        const display1 = initialDropdownSelectedOption;
        const display2 = compareOption.display;
        const normalisedData = parseData(
          parsedData,
          valueKey2,
          config,
          filters,
          initialDropdownSelectedOption
        );

        const circles = generateCircles(
          normalisedData,
          valueKey2,
          currencyKey,
          uiConfig,
          config
        );
        const legends = getLegends(
          data,
          config.publisherKey,
          "value",
          valueKey1,
          config
        );
        const options = constructChart(
          config,
          normalisedData,
          display1,
          display2,
          valueKey1,
          valueKey2,
          config.publisherKey,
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
        const normalisedData = parseData(parsedData, valueKey1);

        const options = constructChart(
          config,
          normalisedData,
          display1,
          display2,
          valueKey1,
          valueKey2,
          config.publisherKey,
          currencyKey,
          uiConfig
        );
        const circles = generateCircles(
          normalisedData,
          valueKey2,
          currencyKey,
          uiConfig,
          config
        );
        const legends = getLegends(
          normalisedData,
          config.publisherKey,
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
    parsedData,
    compareOption,
    initialDropdownSelectedOption,
    currencyKey,
    uiConfig,
    filters,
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
        <TitleContainer isMultiple={!!config?.isInitialDropdown}>
          {
            !!config?.showTitle && <Title text={config?.title} />
          }
          <DropdownContainer>
            {
              (!!config?.isInitialDropdown && !!parsedData?.length) && (
                <MultiSelectDropdown
                  title={filters?.metric}
                  options={getInitialDropdownOptions(parsedData, filters)}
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
                  placeholder={`Search by ${filters?.metric?.toLowerCase()}`}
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
                  dropdownButtonStyle={{ minWidth: "4rem" }}
                  customOptionsContainerStyle={{ minWidth: "4rem", width: "100%" }}
                />
              )
            }
          </DropdownContainer>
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
                onDetailedInisights(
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
