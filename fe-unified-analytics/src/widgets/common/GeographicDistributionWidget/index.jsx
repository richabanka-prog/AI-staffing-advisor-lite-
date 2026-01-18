import React, { useEffect, useMemo, useState } from "react";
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
  InfoContainer,
  Arrow,
  InfoTextContainer,
  TitleTextContainer,
  Banner,
} from "./styles";

import {
  constructDemographicChart,
  getBannerText,
  getCountriesList,
  getDefaultCountry,
  parseRawData,
} from "./helpers";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import Loader from "../../../components/common/Loader";
import TabFilter from "../../../components/common/TabFilter";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import WidgetDownload from "../../../components/common/WidgetDownload";
import Icon from "../../../components/common/Icon";
import Legends from "./Legends";
import DetailedInsightsLink from "../../../components/common/DetailedInsightsLink";

import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import Mixpanel from "../../../services/MixPanel";

const MAX_COUNTRIES = 7;

const MORE_OPTION = {
  key: "more",
  display: "+More",
};

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
  zIndex: 3,
  minWidth: "7rem"
};

const GeographicDistributionWidget = ({
  data,
  config,
  filters,
  onFilterChange,
  onDownload,
  onDetailedInisights
}) => {
  const [selection, setSelection] = useState({
    metric: null,
    country: null,
  });
  const [chartOptions, setChartOptions] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isInfoHovering, toggleHovering] = useState(false);
  const [isCountryDropdownOpen, toggleCountryDropdown] = useState(false);

  const filteredData = useMemo(() => {
    if (!config || !data?.length) return [];
    const filtered = parseRawData(data, config)
    return filtered;
  }, [data, config]);

  const countriesList = useMemo(() => {
    if (!config || !filteredData?.length) return [];
    return getCountriesList(filteredData, config)
  }, [filteredData, config]);


  const handleFilterChange = (opt, type = "metric") => {
    setSelection(sf => ({ ...sf, [type]: opt }));
    setChartOptions(null);
    Mixpanel.trackEvent("Geographic Distribution Option selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config.title,
      [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
      [MIXPANEL_ATTRIBUTES_KEY.SELECTION_MADE]: opt?.display,
      [MIXPANEL_ATTRIBUTES_KEY.COUNTRY_SELECTED]: selection?.country?.display,
    });
  };

  const onCountryFilterChange = (option) => {
    if (option.key === MORE_OPTION.key) {
      toggleCountryDropdown(!isCountryDropdownOpen);
    } else {
      if (onCountryChange) {
        const payload = {
          ...config.filtersToUpdate.reduce(
            (acc, lf) => ({ ...acc, [lf.name]: option.display }),
            {}
          ),
        };
        setSelectedCountry(option);
        toggleCountryDropdown(false);
        setChartOptions(null);
        onCountryChange("viewMoreFilters", payload);
      }
    }
  };

  const countryOptions = useMemo(() => {
    if (!!config?.countryFilter && !!countriesList?.length) {
      if (countriesList.length > MAX_COUNTRIES) {
        if (
          !!countriesList
            .slice(MAX_COUNTRIES)
            .find((item) => item.key === selection?.country?.key)
        ) {
          const slice = countriesList.slice(0, MAX_COUNTRIES - 1);
          const option = countriesList
            .slice(MAX_COUNTRIES)
            .find((item) => item.key === selection?.country?.key);
          return [...slice, option, MORE_OPTION];
        }
        const slice = countriesList.slice(0, MAX_COUNTRIES);
        return [...slice, MORE_OPTION];
      }
      return countriesList;
    }
    return [];
  }, [countriesList, !!config?.countryFilter, selection?.country]);

  const dropdownOptions = useMemo(() => {
    if (
      !!config?.countryFilter &&
      !!countriesList?.length &&
      !!selection?.country
    ) {
      const slice = countriesList.slice(0, MAX_COUNTRIES - 1);
      if (!!slice.find((item) => item.key === selection?.country?.key)) {
        return countriesList.slice(MAX_COUNTRIES);
      } else {
        return countriesList
          .slice(MAX_COUNTRIES - 1)
          .filter((item) => item.key !== selection?.country?.key);
      }
    }
    return [];
  }, [countriesList, selection?.country, !!config?.countryFilter]);

  useEffect(() => {
    if (config?.options?.length && !selection?.metric) {
      setSelection(sf => ({ ...sf, metric: config?.options[0] }));
    }
  }, [config?.options, selection?.metric]);

  useEffect(() => {
    setChartOptions(null);
    if (!config?.countryFilter) {
      setSelection(sf => ({ ...sf, country: null }));
    }
  }, [selection?.metric, data]);

  useEffect(() => {
    if (!selection?.country) {
      if (!!countriesList?.length && !!config) {
        const defaultCountry = getDefaultCountry(countriesList, filters);
        setSelection(sf => ({ ...sf, country: defaultCountry }));
        if (config.countryFilter) {
          onCountryFilterChange(defaultCountry);
        }
      }
    }
  }, [countriesList, selection?.country, config, filters]);

  useEffect(() => {
    let res = null;
    const get = async () => {
      try {
        setIsLoading(true);
        res = await constructDemographicChart({
          data: filteredData,
          config,
          selection,
        });
        setIsLoading(false);
        setChartOptions(res);
      } catch (e) {
        console.error("Error when constructing geographic chart", e);
        setIsLoading(false);
        setChartOptions(null);
      }
    };
    if (
      filteredData?.length &&
      !!config &&
      !!selection?.country &&
      !chartOptions
    ) {
      get();
    }
  }, [filteredData, config, selection, chartOptions]);

  const bannerText = getBannerText({ data, config, metricFilter: selection?.metric, countryFilter: selection?.country });

  return (
    <GeographicDistributionContainer>
      <Header>
        <TitleContainer>
          <TitleTextContainer>
            {
              !!config?.showTitle && <Title text={config?.title || ""} />
            }
            {
              !!config?.infoText && (
                <InfoContainer>
                  <Icon
                    name="info"
                    className="InfoIcon"
                    onMouseEnter={() => toggleHovering(true)}
                    onMouseLeave={() => toggleHovering(false)}
                  />
                  {
                    isInfoHovering && (
                      <>
                        <InfoTextContainer>
                          {config?.infoText || ""}
                        </InfoTextContainer>
                        <Arrow />
                      </>
                    )
                  }
                </InfoContainer>
              )
            }
          </TitleTextContainer>
          {
            !!config?.optionSelection && (
              <Dropdown
                idKey="display"
                valueKey="display"
                options={config?.options}
                selected={selection?.metric}
                onChange={(option) => handleFilterChange(option, "metric")}
                customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                dropdownButtonStyle={{ minWidth: "7rem" }}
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
                selected={selection?.country}
                onChange={(option) => handleFilterChange(option, "country")}
                customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                style={{ zIndex: 3 }}
              />
            ) : selection?.country && !!selection?.country?.display ? (
              <span className="Demographic__label">
                {selection?.country?.display}
              </span>
            ) : null)
          }
        </TitleContainer>
        {
          (!!onDownload) && (
            <WidgetDownload onDownload={onDownload} />
          )
        }
        {
          (!!config?.countryFilter && !!countryOptions.length && !!selection?.country) && (
            <CountryFilterContainer>
              <TabFilter
                options={countryOptions}
                selected={isCountryDropdownOpen ? MORE_OPTION : selection?.country}
                onChange={(option) => {
                  onCountryFilterChange(option);
                  Mixpanel.trackEvent("Geographic Distribution Option selected", {
                    [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
                    [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
                    [MIXPANEL_ATTRIBUTES_KEY.COUNTRY_SELECTED]: option?.display,
                  });
                }}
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
                      Mixpanel.trackEvent("Geographic Distribution Option selected", {
                        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
                        [MIXPANEL_ATTRIBUTES_KEY.SCREEN_NAME]: config?.screenName || "",
                        [MIXPANEL_ATTRIBUTES_KEY.COUNTRY_SELECTED]: option?.display,
                      });
                    }}
                    onClose={() => toggleCountryDropdown(false)}
                    customOptionsContainerStyle={{
                      ...CUSTOM_OPTIONS_CONTAINER_STYLE,
                      minWidth: "14rem",
                    }}
                    customOptionStyle={{
                      padding: "1rem 0.8rem",
                    }}
                  />
                )
              }
            </CountryFilterContainer>
          )}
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
          (!filteredData?.length || (!isLoading && !chartOptions)) && <WidgetEmptyState />
        }
        {
          (!!chartOptions && !isLoading && !!filteredData?.length) && (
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
                  countryFilter={selection?.country}
                  metricFilter={selection?.metric}
                />
              </ContentContainer>
            ) : (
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
          !!config?.showBanner && bannerText && (
            <Banner>
              <Icon name="info" alt="info" />
              {bannerText}
            </Banner>
          )
        }
        {
          (config?.viewMore && !!chartOptions && !isLoading && !!data?.length) && (
            <DetailedInsightsLink onClick={() => onDetailedInisights()} />
          )
        }
      </Footer>
    </GeographicDistributionContainer>
  );
};

export default GeographicDistributionWidget;
