import React, { useEffect, useMemo, useState } from "react";

import {
  Body,
  CompareContainer,
  ContentContainer,
  DropdownContainer,
  Header,
  Label,
  Legend,
  LegendContent,
  LegendsContainer,
  Marker,
  TitleContainer,
} from "./styles";

import Chart from "../../../../../components/common/Chart";
import Dropdown from "../../../../../components/common/Dropdown";
import Title from "../../../../../components/common/Title";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";

import { constructChart, getLegends } from "./helpers";

const AttributionByWidget = ({ data, config }) => {
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [selectedMetric, setSelectedMetric] = useState(null);

  const filters = useMemo(() => {
    if (!config) return null;
    return config?.filterOptions;
  }, [config]);

  const metrics = useMemo(() => {
    if (!selectedFilter) return null;
    return selectedFilter?.options;
  }, [selectedFilter]);

  const handleFilterChange = ({ options }) => {
    setSelectedFilter(options);
  };

  const handleMetricChange = ({ options }) => {
    setSelectedMetric(options);
  };

  useEffect(() => {
    if (!!filters?.length) {
      setSelectedFilter(filters?.[0]);
    }
  }, []);

  useEffect(() => {
    if (!!metrics?.length) {
      setSelectedMetric(metrics?.[0]);
    }
  }, [metrics]);

  const legends = getLegends({
    data: data?.[selectedFilter?.key],
    config,
  });

  const chartOptions = useMemo(() => {
    if (!data || !config || !selectedFilter || !selectedMetric) return null;

    const filterData = data?.[selectedFilter?.key];
    if (!filterData?.length) return null;

    const options = constructChart({
      data: filterData,
      config,
      selectedFilter,
      selectedMetric,
    });
    return options;
  }, [data, config, selectedFilter, selectedMetric]);

  return (
    <CompareContainer>
      <Header>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config.title} />}
        </TitleContainer>
        <DropdownContainer>
          <Dropdown
            options={filters}
            onChange={(options) => handleFilterChange({ options })}
            selected={selectedFilter}
            idKey="key"
            valueKey="title"
          />
          <Dropdown
            options={metrics}
            onChange={(options) => handleMetricChange({ options })}
            selected={selectedMetric}
            idKey="key"
            valueKey="title"
          />
        </DropdownContainer>
      </Header>
      <Body>
        <ContentContainer orientation={config?.orientation}>
          <Chart options={chartOptions} />
          <LegendsContainer>
            {!!legends?.length &&
              legends.map((legend) => (
                <Legend key={legend.label}>
                  <Marker color={legend.color} />
                  <LegendContent>
                    <Label>{legend.label}</Label>
                  </LegendContent>
                </Legend>
              ))}
          </LegendsContainer>
        </ContentContainer>
        {(!chartOptions || !data) && <WidgetEmptyState />}
      </Body>
    </CompareContainer>
  );
};

export default AttributionByWidget;
