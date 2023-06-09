import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  GeographicDistributionContainer,
  HeaderContainer,
  TitleContainer,
  EmptyContainer,
  Link,
  HeaderRight
} from "./styles";
import {
  constructDemographicChart,
  getCountriesList,
  getDefaultCountry,
} from "./helpers";

import Title from "../../components/common/Title";
import Dropdown from "../../components/common/Dropdown";
import Loader from "../../components/common/Loader";
import EmptyText from "../../components/common/EmptyText";

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: "auto",
  right: 0,
};

const CUSTOM_OPTION_STYLE = {
  minWidth: "10rem",
  maxWidth: "14rem",
  width: "100%",
};

const GeographicDistributionWidget = ({ data, config, filters, onViewMore }) => {
  const [filter, setFilter] = useState(null);
  const [chartOptions, setChartOptions] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const countriesList = useMemo(() => getCountriesList(data), [data]);
  const [selectedCountry, setSelectedCountry] = useState(null);

  const onFilterChange = (option) => {
    setFilter(option);
    setChartOptions(null);
  };

  const onCountryChange = (option) => {
    setSelectedCountry(option);
    setChartOptions(null);
  };

  useEffect(() => {
    if (config?.options?.length) {
      setFilter(config?.options[0]);
    }
  }, [config?.options]);

  useEffect(() => {
    if (!!filters) {
      if (!!filters?.country) {
        setSelectedCountry({ display: filters.country })
      } else {
        setSelectedCountry(getDefaultCountry(countriesList))
      }
      setChartOptions(null);
    } else if (!!countriesList && !!config?.optionSelection) {
      setSelectedCountry(getDefaultCountry(countriesList))
    }
  }, [filters, countriesList, config?.optionSelection])

  useEffect(() => {
    let res = null;
    const get = async () => {
      try {
        setIsLoading(true);
        if (config.optionSelection) {
          if (!!filter) {
            res = await constructDemographicChart(
              data,
              selectedCountry.display,
              filter.targetKey,
              filter.valueKey,
              filter.display,
              config.countryKey,
              config.stateKey
            );
          }
        } else if (!!filters) {
          res = await constructDemographicChart(
            data,
            selectedCountry.display,
            config.metricTargetKey,
            config.metricValueKey,
            filters?.metric,
            config.countryTargetKey,
            config.stateTargetKey
          );
        }
        setIsLoading(false);
        setChartOptions(res);
      } catch (e) {
        console.error("Error when constructing geographic chart", e)
        setIsLoading(false);
        setChartOptions(null)
      }
    };
    if (data?.length && !!config && !!selectedCountry?.display && !chartOptions) {
      get();
    }
  }, [data, filter, config, selectedCountry, filters, chartOptions]);


  return (
    <GeographicDistributionContainer>
      <HeaderContainer>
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
                onChange={onFilterChange}
                customOptionStyle={CUSTOM_OPTION_STYLE}
              />
            )
          }
        </TitleContainer>
        <HeaderRight>
          {
            !!config?.countrySelection && (
              countriesList && countriesList.length > 1 ? (
                <Dropdown
                  idKey="display"
                  valueKey="display"
                  options={countriesList}
                  selected={selectedCountry}
                  onChange={onCountryChange}
                  customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                  customOptionStyle={CUSTOM_OPTION_STYLE}
                />
              ) : (
                <span className="Demographic__label">
                  {selectedCountry?.display ?? ""}
                </span>
              )
            )
          }
          {
            config?.viewMore && <Link onClick={() => onViewMore("geographicDistribution")}>View more</Link>
          }
        </HeaderRight>
      </HeaderContainer >
      {isLoading && (
        <EmptyContainer>
          <Loader />
        </EmptyContainer>
      )}
      {
        (!data?.length || (!isLoading && !chartOptions)) ? (
          <EmptyContainer>
            <EmptyText />
          </EmptyContainer>
        ) : null
      }
      {
        !!chartOptions && !isLoading && !!data?.length && (
          <HighchartsReact
            highcharts={Highcharts}
            options={chartOptions}
            constructorType={"mapChart"}
            key="mapChart"
          />
        )
      }
    </GeographicDistributionContainer >
  );
};

export default GeographicDistributionWidget;
