import React, { useEffect, useMemo, useState } from "react";

import {
  Body,
  CompareContainer,
  ContentContainer,
  EventsDistributionContainer,
  Footer,
  Header,
  LegendContainer,
  PieChartContainer,
  Seperator,
  TitleContainer,
} from "./styles";

import Chart from "../../../../../components/common/Chart";
import Dropdown from "../../../../../components/common/Dropdown";
import DropdownWithMultiSelect from "../../../../../components/common/DropdownWithMultiSelect";
import Title from "../../../../../components/common/Title";
import WidgetEmptyState from "../../../../../components/common/WidgetEmptyState";

import { constructChart, constructPieChart, getLegend, getLegendOption, getOthers } from "./helpers";

const EventsDistributionWidget = ({ data, config }) => {
  const [selectedFilter, setSelectedFilter] = useState(null);
  const [selectedMetrics, setSelectedMetrics] = useState(null);

  const filters = useMemo(() => {
    return config?.filters;
  }, [config]);

  const metrics = useMemo(() => {
    return config?.metrics;
  }, [config]);

  const compareChartOptions = useMemo(() => {
    if (!!data && !!config) {
      if (!!config?.optionSelection && !selectedFilter) return null;
      const filteredData = data?.[selectedFilter?.value];
      const options = constructChart({
        data: filteredData,
        config,
        metricFilter: selectedMetrics,
      });
      return options;
    }

    return null;
  }, [data, config, selectedFilter, selectedMetrics]);

  const pieChartOptions = useMemo(() => {
    if (!!data && !!config) {
      const filteredData = data?.[selectedFilter?.value];
      const newData = filteredData && filteredData?.length > 10 ? getOthers(filteredData) : filteredData;
      return constructPieChart({ data: newData, selectedFilter, config });
    }
    return null;
  }, [data, config, selectedFilter]);

  const handleFilterChange = ({ options }) => {
    setSelectedFilter(options);
  };

  const handleMetricChange = ({ options }) => {
    setSelectedMetrics(options);
  };

  useEffect(() => {
    if (!!config?.optionSelection && !!filters?.length) {
      setSelectedFilter(filters?.[0]);
    }
  }, [config]);

  useEffect(() => {
    if (!!config?.optionSelection && !!metrics?.length) {
      setSelectedMetrics([metrics?.[0], metrics?.[1]]);
    }
  }, [config]);

  return (
    <EventsDistributionContainer>
      <Header>
        <TitleContainer>
         <div>
         {!!config?.showTitle && <Title text={config.title} />}
         </div>
          {!!filters?.length && (
            <Dropdown
              idKey="display"
              valueKey="display"
              options={filters}
              selected={selectedFilter}
              onChange={(options) => handleFilterChange({ options })}
              style={{
               marginRight: "1rem",
               zIndex: 5
            }}
            />
          )}
        </TitleContainer>
      </Header>
      <ContentContainer orientation="horizontal">
         <PieChartContainer>
            {!!pieChartOptions && <Chart options={pieChartOptions} />}
         </PieChartContainer>
         <Seperator/>
        <CompareContainer>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "start",
              marginBottom: "2rem",
            }}
          >
            {!!metrics?.length && (
              <DropdownWithMultiSelect
                idKey="display"
                valueKey="display"
                selected={selectedMetrics}
                options={metrics}
                displayFormatter={() => getLegendOption(selectedMetrics)}
                onChange={(options) => handleMetricChange({ options })}
                maxSelectionLimit={2}
                minSelectionLimit={2}
                disabledTextColor="#A0AEC0"
                customOptionsContainerStyle={{
                  padding: "4px",
                }}
                customOptionStyle={{
                  gap: "0",
                }}
              />
            )}
          </div>
          {!!compareChartOptions && <Chart options={compareChartOptions} />}
          {!compareChartOptions && !data && <WidgetEmptyState />}
          <Footer>
            {!!compareChartOptions && (
              <LegendContainer>
                {getLegend(selectedMetrics)}
              </LegendContainer>
            )}
          </Footer>
        </CompareContainer>
      </ContentContainer>
    </EventsDistributionContainer>
  );
};

export default EventsDistributionWidget;
