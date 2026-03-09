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

const SourceAttributionWidget = ({ data, config }) => {
  const [selectedMetric, setSelectedMetric] = useState(null);

  const metrics = useMemo(() => {
    if (!config) return null;
    return config?.metricOptions;
  }, [config]);

  const handleMetricChange = ({ options }) => {
    setSelectedMetric(options);
  };

  useEffect(() => {
    if (!!metrics?.length) {
      setSelectedMetric(metrics?.[0]);
    }
  }, [metrics]);

  const legends = getLegends({
    data,
    config,
  });

  const chartOptions = useMemo(() => {
    if (!data || !config || !selectedMetric) return null;

    const options = constructChart({
      data,
      config,
      selectedMetric,
    });
    return options;
  }, [data, config, selectedMetric]);

  return (
    <CompareContainer>
      <Header>
        <TitleContainer>
          {!!config?.showTitle && <Title text={config.title} />}
        </TitleContainer>
        <DropdownContainer>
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

export default SourceAttributionWidget;
