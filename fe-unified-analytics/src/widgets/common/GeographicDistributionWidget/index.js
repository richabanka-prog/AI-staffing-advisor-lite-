import React, { useEffect, useMemo, useState } from "react";

import {
  GeographicDistributionContainer,
  HeaderContainer,
  TitleContainer,
  EmptyContainer,
  Link,
  HeaderRight,
} from "./styles";
import {
  constructDemographicChart,
  getCountriesList,
  getDefaultCountry,
} from "./helpers";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import Loader from "../../../components/common/Loader";
import EmptyText from "../../../components/common/EmptyText";
import DetailedInsights from "../../../components/common/DetailedInsights";
import Chart from "../../../components/common/Chart";

import { DEVICE_SIZES_PX, MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";

const CUSTOM_OPTION_STYLE = {
  minWidth: "10rem",
  maxWidth: "14rem",
  width: "100%",
};
const DROPDOWN_BUTTON_STYLE = {
  width: "100%",
  marginTop: "1rem",
};

const GeographicDistributionWidget = ({
  data,
  config,
  onViewMore,
  uiConfig,
  filters = null
}) => {
  const [metricFilter, setMetricFilter] = useState(null);
  const [chartOptions, setChartOptions] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(null);

  const countriesList = useMemo(
    () => getCountriesList(data, config?.countryTargetKey),
    [data, config?.countryTargetKey]
  );

  const CUSTOM_OPTIONS_CONTAINER_STYLE = {
    left: 0,
    right: "auto",
    maxHeight: "50vh",
    ...(uiConfig &&
      uiConfig?.width < DEVICE_SIZES_PX.MOBILE && {
      width: "100%",
    }),
  };

  const onFilterChange = (option) => {
    setMetricFilter(option);
    setChartOptions(null);
    onTrackMixPanelEvent(
      "Geographic Distribution Option Selected",
      {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
        "Screen name": "Detailed Insights Page",
        "Country Selected": option?.display
      }
    );
  };

  const onCountryChange = (option) => {
    setSelectedCountry(option);
    onTrackMixPanelEvent("Geographic Distribution Option Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      "Option Selected": metricFilter?.display,
      "Country Selected": option?.display,
    });
    setChartOptions(null);
  };

  useEffect(() => {
    if (config?.options?.length) {
      setMetricFilter(mf => mf || config?.options[0]);
    }
  }, [config?.options]);

  useEffect(() => {
    setChartOptions(null);
  }, [data]);

  useEffect(() => {
    if (!!countriesList?.length && !!config) {
      const defaultCountry = getDefaultCountry(countriesList);
      setSelectedCountry(sc => sc || defaultCountry);
    }
  }, [countriesList, config]);

  useEffect(() => {
    let res = null;
    const get = async () => {
      try {
        setIsLoading(true);
        if (config.optionSelection) {
          if (!!metricFilter) {
            console.log("hi1");
            res = await constructDemographicChart(
              data,
              selectedCountry.display,
              metricFilter.targetKey,
              metricFilter.valueKey,
              metricFilter.display,
              config.countryTargetKey,
              config.stateTargetKey,
              config.hcTargetKey,
              config.hcValueKey,
              uiConfig,
              config
            );
          }
        } else if (!!config.countrySelection && !!config?.metric) {
          console.log("hi2");
          res = await constructDemographicChart(
            data,
            selectedCountry.display,
            config.metricTargetKey,
            config.metricValueKey,
            config?.metric,
            config.countryTargetKey,
            config.stateTargetKey,
            config.hcTargetKey,
            config.hcValueKey,
            config?.viewMore,
            uiConfig,
            config
          );
        }
        setIsLoading(false);
        setChartOptions(res);
      } catch (e) {
        console.error("Error when constructing geographic chart", e);
        setIsLoading(false);
        setChartOptions(null);
      }
    };
    if (
      data?.length &&
      !!config &&
      !!selectedCountry?.display &&
      !chartOptions
    ) {
      get();
    }
  }, [
    data,
    metricFilter,
    config,
    selectedCountry,
    filters,
    chartOptions,
    uiConfig,
  ]);

  return (
    <GeographicDistributionContainer>
      <HeaderContainer screenWidth={uiConfig?.width}>
        <TitleContainer screenWidth={uiConfig?.width}>
          {
            !!config?.showTitle && <Title text={config?.title || ""} />
          }
          {
            !!config?.optionSelection && (
              <Dropdown
                idKey="display"
                valueKey="display"
                options={config?.options}
                selected={metricFilter}
                onChange={onFilterChange}
                customOptionStyle={CUSTOM_OPTION_STYLE}
                customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                dropdownButtonStyle={
                  uiConfig?.width < DEVICE_SIZES_PX.TABLET
                    ? DROPDOWN_BUTTON_STYLE
                    : {}
                }
                style={{ zIndex: 2 }}
              />
            )
          }
        </TitleContainer>
        <HeaderRight screenWidth={uiConfig?.width}>
          {
            !!config?.countrySelection &&
            (countriesList && countriesList.length > 1 ? (
              <Dropdown
                idKey="display"
                valueKey="display"
                options={countriesList}
                selected={selectedCountry}
                onChange={onCountryChange}
                customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                customOptionStyle={CUSTOM_OPTION_STYLE}
                dropdownButtonStyle={
                  uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                    ? DROPDOWN_BUTTON_STYLE
                    : {}
                }
              />
            ) : selectedCountry && !!selectedCountry.display ? (
              <span className="Demographic__label">
                {selectedCountry.display}
              </span>
            ) : null)}
          {
            config?.viewMore &&
            !!chartOptions &&
            !isLoading &&
            !!data?.length && (
              <Link
                screenWidth={uiConfig?.width}
                onClick={() => onViewMore("geographicDistribution", uiConfig)}
              >
                <DetailedInsights />
              </Link>
            )
          }
        </HeaderRight>
      </HeaderContainer>
      {
        isLoading && (
          <EmptyContainer>
            <Loader />
          </EmptyContainer>
        )
      }
      {
        !data?.length || (!isLoading && !chartOptions) && (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        )
      }
      {
        !!chartOptions && !isLoading && !!data?.length && (
          <Chart
            options={chartOptions}
            constructorType={"mapChart"}
            key="mapChart"
          />
        )
      }
    </GeographicDistributionContainer>
  );
};

export default GeographicDistributionWidget;
