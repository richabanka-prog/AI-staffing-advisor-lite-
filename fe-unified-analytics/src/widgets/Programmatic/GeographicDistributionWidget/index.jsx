import React, { useEffect, useMemo, useState, useRef, useLayoutEffect } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  GeographicDistributionContainer,
  Header,
  TitleContainer,
  Body,
  Footer,
  EmptyContainer,
  CountryFilterContainer,
  ContentContainer,
  ChartContainer,
  DetailedInsightsContainer
} from "./styles";

import {
  constructDemographicChart,
  getCountriesList,
  getDefaultCountry,
} from "./helpers";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import Loader from "../../../components/common/Loader";
import TabFilter from "../../../components/common/TabFilter";
import DetailedInsights from "../../../components/common/DetailedInsights";
import Legends from "./Legends";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";

import { DEVICE_SIZES_PX, MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import Mixpanel from "../../../services/MixPanel";

const MAX_COUNTRIES = 7;

const MORE_OPTION = {
  key: "more",
  display: "+More",
};

const DROPDOWN_BUTTON_STYLE = {
  width: "100%",
  marginTop: "1rem",
};

const GeographicDistributionWidget = ({
  data,
  config,
  filters,
  uiConfig,
  onDetailedInisights,
  onFilterChange,
  onDownload
}) => {
  const [filter, setFilter] = useState(null);
  const [chartOptions, setChartOptions] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);
  const containerRef = useRef(null);

  const countriesList = useMemo(
    () => getCountriesList(data, config?.countryKey),
    [data, config?.countryKey]
  );
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [isCountryDropdownOpen, toggleCountryDropdown] = useState(false);

  const CUSTOM_OPTIONS_CONTAINER_STYLE = {
    right: "1rem",
    maxHeight: "30vh",
    width: "fit-content",
    position: "absolute",
    justifySelf: "flex-end"
  };

  const onFilterChangeLocal = (option) => {
    setFilter(option);
    setChartOptions(null);
    Mixpanel.trackEvent("Geographic Distribution Option Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
      [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: option?.display,
      [MIXPANEL_ATTRIBUTES_KEY.COUNTRY_SELECTED]: selectedCountry?.display,
    });
  };

  const onCountryChangeLocal = (option) => {
    setSelectedCountry(option);
    Mixpanel.trackEvent("Geographic Distribution Option Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
      [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: filter?.display,
      [MIXPANEL_ATTRIBUTES_KEY.COUNTRY_SELECTED]: option?.display,
    });
    setChartOptions(null);
  };

  const onCountryFilterChange = (option) => {
    if (option.key === MORE_OPTION.key) {
      toggleCountryDropdown(!isCountryDropdownOpen);
    } else {
      setSelectedCountry(option);
      toggleCountryDropdown(false);
      setChartOptions(null);
      if (onFilterChange) {
        const payload = {
          ...config.filtersToUpdate.reduce(
            (acc, lf) => ({ ...acc, [lf.name]: option.display }),
            {}
          ),
        };
        onFilterChange(payload);
      }
    }
  };

  const countryOptions = useMemo(() => {
    if (!!config?.countryFilter && !!countriesList?.length) {
      if (countriesList.length > MAX_COUNTRIES) {
        if (
          !!countriesList
            .slice(MAX_COUNTRIES)
            .find((item) => item.key === selectedCountry?.key)
        ) {
          const slice = countriesList.slice(0, MAX_COUNTRIES - 1);
          const option = countriesList
            .slice(MAX_COUNTRIES)
            .find((item) => item.key === selectedCountry.key);
          return [...slice, option, MORE_OPTION];
        }
        const slice = countriesList.slice(0, MAX_COUNTRIES);
        return [...slice, MORE_OPTION];
      }
      return countriesList;
    }
    return [];
  }, [countriesList, !!config?.countryFilter, selectedCountry]);

  const dropdownOptions = useMemo(() => {
    if (
      !!config?.countryFilter &&
      !!countriesList?.length &&
      !!selectedCountry
    ) {
      const slice = countriesList.slice(0, MAX_COUNTRIES - 1);
      if (!!slice.find((item) => item.key === selectedCountry.key)) {
        return countriesList.slice(MAX_COUNTRIES);
      } else {
        return countriesList
          .slice(MAX_COUNTRIES - 1)
          .filter((item) => item.key !== selectedCountry.key);
      }
    }
    return [];
  }, [countriesList, selectedCountry, !!config?.countryFilter]);

  useEffect(() => {
    if (config?.options?.length && !filter) {
      setFilter(config?.options[0]);
    }
  }, [config?.options, filter]);

  useEffect(() => {
    setChartOptions(null);
    if (!config?.countryFilter) {
      setSelectedCountry(null);
    }
  }, [filters?.metric, data]);

  useEffect(() => {
    if (!selectedCountry) {
      if (!!countriesList?.length && !!config) {
        const defaultCountry = getDefaultCountry(countriesList, filters);
        setSelectedCountry(defaultCountry);
        if (config.countryFilter) {
          onCountryFilterChange(defaultCountry);
        }
      }
    }
  }, [countriesList, selectedCountry, config, filters]);

  useEffect(() => {
    let res = null;
    const get = async () => {
      try {
        setIsLoading(true);
        if (config.optionSelection) {
          if (!!filter) {
            res = await constructDemographicChart({
              data,
              config,
              filter,
              country: selectedCountry.display,
              uiConfig,
              containerWidth
            });
          }
        } else if (!!filters) {
          res = await constructDemographicChart({
            data,
            config,
            filters,
            country: selectedCountry.display,
            uiConfig,
            containerWidth
          });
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
  }, [data, filter, config, selectedCountry, filters, chartOptions, uiConfig, containerWidth]);

  useEffect(() => {
    function updateSize() {
      setContainerWidth(containerRef.current?.clientWidth);
      setChartOptions(null);
    }
    window.addEventListener('resize', updateSize);
    updateSize();
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  return (
    <GeographicDistributionContainer ref={containerRef}>
      <Header>
        <TitleContainer>

          {
            !!config?.showTitle && <Title text={config?.title || ""} />
          }
          {
            !!config?.optionSelection && (
              <Dropdown
                idKey="display"
                valueKey="display"
                options={config?.options}
                selected={filter}
                onChange={onFilterChangeLocal}
                customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                dropdownButtonStyle={
                  uiConfig?.width < DEVICE_SIZES_PX.TABLET
                    ? DROPDOWN_BUTTON_STYLE
                    : {}
                }
              />
            )
          }
          {
            !!config?.countrySelection &&
            (countriesList && countriesList.length > 1 ? (
              <Dropdown
                idKey="display"
                valueKey="display"
                options={countriesList}
                selected={selectedCountry}
                onChange={onCountryChangeLocal}
                customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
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
            ) : null)
          }
        </TitleContainer>
        {
          (!!config?.countryFilter && !!countryOptions.length && !!selectedCountry) && (
            <CountryFilterContainer>
              <TabFilter
                options={countryOptions}
                selected={isCountryDropdownOpen ? MORE_OPTION : selectedCountry}
                onChange={(option) => {
                  onCountryFilterChange(option);
                  Mixpanel.trackEvent("Geographic Distribution Option Selected", {
                    [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
                    [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
                    [MIXPANEL_ATTRIBUTES_KEY.COUNTRY_SELECTED]: option?.display,
                  });
                }}
                uiConfig={uiConfig}
              />
              {
                isCountryDropdownOpen && (
                  <Dropdown
                    idKey="key"
                    valueKey="display"
                    showSelected={false}
                    isOpen
                    options={dropdownOptions}
                    onChange={(option) => {
                      onCountryFilterChange(option);
                      Mixpanel.trackEvent("Geographic Distribution Option Selected", {
                        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
                        [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
                        [MIXPANEL_ATTRIBUTES_KEY.COUNTRY_SELECTED]: option?.display,
                      });
                    }}
                    onClose={() => toggleCountryDropdown(false)}
                    customOptionsContainerStyle={{
                      ...CUSTOM_OPTIONS_CONTAINER_STYLE,
                      minWidth: "14rem",
                      width: "auto"
                    }}
                    customOptionStyle={{
                      padding: "1rem 0.8rem",
                    }}
                    dropdownButtonStyle={
                      uiConfig?.width < DEVICE_SIZES_PX.MOBILE
                        ? DROPDOWN_BUTTON_STYLE
                        : {}
                    }
                  />
                )
              }
            </CountryFilterContainer>
          )}
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
      </Header>
      <Body>
        {
          isLoading && (
            <EmptyContainer>
              <Loader />
            </EmptyContainer>
          )
        }
        {
          (!data?.length || (!isLoading && !chartOptions)) && <WidgetEmptyState />
        }
        {
          (!!chartOptions && !isLoading && !!data?.length) && (
            !!config?.showLegends ? (
              <ContentContainer>
                <ChartContainer>
                  <HighchartsReact
                    highcharts={Highcharts}
                    options={chartOptions}
                    constructorType={"mapChart"}
                    key="mapChart"
                  />
                </ChartContainer>
                <Legends
                  data={data}
                  config={config}
                  countryFilter={selectedCountry}
                  metricFilter={filter}
                />
              </ContentContainer>
            ) :
              (
                <HighchartsReact
                  highcharts={Highcharts}
                  options={chartOptions}
                  constructorType={"mapChart"}
                  key="mapChart"
                />
              )
          )
        }
      </Body>
      <Footer>
        {
          (config?.viewMore && !!chartOptions && !isLoading && !!data?.length) && (
            <DetailedInsightsContainer
              screenWidth={uiConfig?.width}
              onClick={() => onDetailedInisights()}
            >
              <DetailedInsights />
            </DetailedInsightsContainer>
          )}
      </Footer>
    </GeographicDistributionContainer>
  );
};

export default GeographicDistributionWidget;
