import React, { useEffect, useMemo, useState } from "react";

import {
  GeographicDistributionContainer,
  HeaderContainer,
  TitleContainer,
  EmptyContainer,
  Link,
  HeaderRight,
  ContentContainer,
  ChartContainer,
  Banner,
} from "./styles";
import {
  constructDemographicChart,
  getBannerText,
  getCountriesList,
  getDefaultCountry,
} from "./helpers";

import Title from "../../../components/common/Title";
import Dropdown from "../../../components/common/Dropdown";
import Loader from "../../../components/common/Loader";
import DetailedInsights from "../../../components/common/DetailedInsights";
import Chart from "../../../components/common/Chart";
import WidgetEmptyState from "../../../components/common/WidgetEmptyState";
import Icon from "../../../components/common/Icon";
import Legends from "./Legends";

import { MIXPANEL_ATTRIBUTES_KEY } from "../../../constants/AppConstants";
import { onTrackMixPanelEvent } from "../../../helpers/eventHandler";
import { getDropdownOptionsStyles } from "../../../utils/helpers";

const GeographicDistributionWidget = ({
  data,
  config,
  onViewMore,
  uiConfig,
  filters = null,
}) => {
  const [metricFilter, setMetricFilter] = useState(null);
  const [chartOptions, setChartOptions] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(null);

  const countriesList = useMemo(
    () => getCountriesList(data, config?.countryTargetKey),
    [data, config?.countryTargetKey]
  );

  const onFilterChange = (option) => {
    setMetricFilter(option);
    setChartOptions(null);
    onTrackMixPanelEvent("Geographic Distribution Option Selected", {
      [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
      "Screen name": config?.screenName || "Detailed Insights Page",
      "Option Selected": option?.display,
    });
  };

  const onCountryChange = (option) => {
    setSelectedCountry(option);
    onTrackMixPanelEvent(
      config?.mixPanelCountryDropdownEventName ||
      "Geographic Distribution Country Option Selected",
      {
        [MIXPANEL_ATTRIBUTES_KEY.WIDGET_NAME]: config?.title,
        "Option Selected": metricFilter?.display,
        "Country Selected": option?.display,
        ...(!!config.screenName && { "Screen Name": config.screenName || "" }),
      }
    );
    setChartOptions(null);
  };

  useEffect(() => {
    if (config?.options?.length) {
      setMetricFilter((mf) => mf || config?.options[0]);
    }
  }, [config?.options]);

  useEffect(() => {
    setChartOptions(null);
  }, [data]);

  useEffect(() => {
    if (!!countriesList?.length && !!config) {
      const defaultCountry = getDefaultCountry(countriesList, filters);
      setSelectedCountry((sc) => {
        console.log("setting default country", { sc, defaultCountry })
        return sc || defaultCountry
      });
    }
  }, [countriesList, config, filters]);

  useEffect(() => {
    let res = null;
    const get = async () => {
      try {
        setIsLoading(true);
        if (config.optionSelection) {
          if (!!metricFilter) {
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
    chartOptions,
    uiConfig,
  ]);

  const bannerText = getBannerText(data, config, metricFilter, selectedCountry);

  return (
    <GeographicDistributionContainer
      isEmpty={!data?.length || (!isLoading && !chartOptions)}
    >
      <HeaderContainer screenWidth={uiConfig?.width}>
        <TitleContainer screenWidth={uiConfig?.width}>
          {!!config?.showTitle && <Title text={config?.title || ""} />}
          {!!config?.optionSelection && !!config?.options?.length && (
            <Dropdown
              idKey="display"
              valueKey="display"
              options={config?.options}
              selected={metricFilter}
              onChange={onFilterChange}
              {...getDropdownOptionsStyles(uiConfig)}
              style={{ zIndex: 2 }}
            />
          )}
        </TitleContainer>
        <HeaderRight screenWidth={uiConfig?.width}>
          {!!config?.countrySelection &&
            !!data?.length &&
            !!countriesList?.length && (
              <Dropdown
                idKey="display"
                valueKey="display"
                options={countriesList}
                selected={selectedCountry}
                onChange={onCountryChange}
                {...getDropdownOptionsStyles(uiConfig)}
              />
            )}
          {config?.viewMore &&
            !!chartOptions &&
            !isLoading &&
            !!data?.length && (
              <Link
                screenWidth={uiConfig?.width}
                onClick={() => onViewMore("geographicDistribution", uiConfig)}
              >
                <DetailedInsights />
              </Link>
            )}
        </HeaderRight>
      </HeaderContainer>
      {isLoading && (
        <EmptyContainer>
          <Loader />
        </EmptyContainer>
      )}
      {(!data?.length || (!isLoading && !chartOptions)) && <WidgetEmptyState />}
      {!!chartOptions && !isLoading && !!data?.length ? (
        !!config?.showLegends ? (
          <ContentContainer>
            <ChartContainer>
              <Chart
                options={chartOptions}
                constructorType={"mapChart"}
                key="mapChart"
                style={{
                  flex: 1,
                }}
              />
            </ChartContainer>
            <Legends
              data={data}
              config={config}
              countryFilter={selectedCountry}
              metricFilter={metricFilter}
            />
          </ContentContainer>
        ) : (
          <Chart
            options={chartOptions}
            constructorType={"mapChart"}
            key="mapChart"
          />
        )
      ) : null}
      {!!config?.showBanner && bannerText && <Banner>
        <Icon name="info" alt="info" />
        {bannerText}
      </Banner>}
    </GeographicDistributionContainer>
  );
};

export default GeographicDistributionWidget;