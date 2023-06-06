import React, { useEffect, useMemo, useState } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

import {
  GeographicDistributionContainer,
  HeaderContainer,
  TitleContainer,
  EmptyContainer,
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

const GeographicDistributionWidget = ({ data, options }) => {
  const [filter, setFilter] = useState(null);
  const [chartOptions, setChartOptions] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const countriesList = useMemo(() => getCountriesList(data), [data]);
  const [selectedCountry, setSelectedCountry] = useState(
    getDefaultCountry(countriesList)
  );

  const onFilterChange = (option) => {
    setFilter(option);
  };

  const onCountryChange = (option) => {
    setSelectedCountry(option);
  };

  useEffect(() => {
    if (options?.length) {
      setFilter(options[0]);
    }
  }, [options]);

  useEffect(() => {
    let res = null;
    const get = async () => {
      setIsLoading(true);
      const key = filter?.key;
      res = await constructDemographicChart(data, selectedCountry.display, key);
      setIsLoading(false);
      setChartOptions(res);
    };
    if (data?.length && filter) {
      setChartOptions(null);
      get();
    }
  }, [data, filter, selectedCountry]);

  return (
    <GeographicDistributionContainer>
      <HeaderContainer>
        <TitleContainer>
          <Title text="Geographic distribution on" />
          <Dropdown
            idKey="display"
            valueKey="display"
            options={options}
            selected={filter}
            onChange={onFilterChange}
            customOptionStyle={CUSTOM_OPTION_STYLE}
          />
        </TitleContainer>
        {countriesList && countriesList.length > 1 ? (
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
        )}
      </HeaderContainer>
      {isLoading && (
        <EmptyContainer>
          <Loader />
        </EmptyContainer>
      )}
      {!data?.length ? (
        <EmptyContainer>
          <EmptyText />
        </EmptyContainer>
      ) : null}
      {!!chartOptions && !isLoading && (
        <HighchartsReact
          highcharts={Highcharts}
          options={chartOptions}
          constructorType={"mapChart"}
          key="mapChart"
        />
      )}
    </GeographicDistributionContainer>
  );
};

export default GeographicDistributionWidget;
