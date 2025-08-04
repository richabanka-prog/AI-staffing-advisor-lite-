import { useState, useMemo, useEffect } from "react";

import {
  RegionHealthDistributionContainer,
  Body,
  Header,
  ChartContainer,
  Footer,
  Legend,
} from "./styles";

import Chart from "../../../../components/common/Chart";
import Dropdown from "../../../../components/common/Dropdown";
import Title from "../../../../components/common/Title";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";

import { constructChart } from "./helpers";
import { RISK_LABEL_MAP } from "../../../../pages/PredictiveAnalytics/constants";

const tabs = [
  { title: "Job health distribution", key: "job" },
  { title: "Region health distribution", key: "region" },
]

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh"
};

const RegionHealthDistribution = ({
  data,
  config,
  filters,
  onFilterChange,
  onGlobalFilterChange
}) => {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [selectedDimension, setSelectedDimension] = useState(null);
  const [selectedMetric, setSelectedMetric] = useState(null);

  const chartOptions = useMemo(() => {
    if (!data?.length || !config || !selectedDimension || !selectedMetric) return null;
    return constructChart({
      data,
      config,
      dimension: selectedDimension,
      metric: selectedMetric,
      type: filters?.type,
      onFilterChange: onGlobalFilterChange
    })
  }, [data, config, selectedDimension, selectedMetric, filters, onGlobalFilterChange])

  const handleFilterChange = ({ option, type }) => {
    if (type === "dimension") {
      onFilterChange({
        field: config.dimensionUpdateKey,
        value: option.key
      })
    } else if (type === "metric") {
      onFilterChange({
        field: config.metricUpdateKey,
        value: option.key
      })
    }
  }

  const handleTabChange = (tab) => {
    onFilterChange({
      field: config.typeUpdateKey,
      value: tab.key
    })
  }

  useEffect(() => {
    if (!!filters?.type) {
      if (filters.type === "job") {
        setActiveTab(tabs[0])
      } else {
        setActiveTab(tabs[1])
      }
    }
    if (!!filters?.dimension) {
      if (config?.dimensionOptions?.length) {
        const option = config?.dimensionOptions?.find(o => o.key === filters?.dimension)
        setSelectedDimension(option || null)
      }
    }
    if (!!filters?.metric) {
      if (config?.metricOptions?.length) {
        const option = config?.metricOptions?.find(o => o.key === filters?.metric)
        setSelectedMetric(option || null)
      }
    }
  }, [JSON.stringify(config), JSON.stringify(filters)])

  return (
    <RegionHealthDistributionContainer isEmpty={!chartOptions || !data?.length}>
      <Header>
        <Title text={config?.title || ""} />
        {
          !!config?.dimensionOptions?.length && (
            <Dropdown
              idKey="display"
              valueKey="display"
              options={config?.dimensionOptions || []}
              selected={selectedDimension}
              onChange={(option) => handleFilterChange({ option, type: "dimension" })}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
              style={{ zIndex: 3 }}
            />
          )
        }
        {
          !!config?.metricOptions?.length && (
            <Dropdown
              idKey="display"
              valueKey="display"
              options={config?.metricOptions || []}
              selected={selectedMetric}
              onChange={(option) => handleFilterChange({ option, type: "metric" })}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
              style={{ zIndex: 3 }}
            />
          )
        }
      </Header>
      <Body>
        {
          !!chartOptions && (
            <ChartContainer>
              <Chart options={chartOptions} />
            </ChartContainer>
          )
        }
        {
          !chartOptions && <WidgetEmptyState />
        }
        {
          !!chartOptions && (
            <Footer>
              <Legend>{`${RISK_LABEL_MAP[selectedMetric.order[0]]?.label || selectedMetric.order[0]} to ${RISK_LABEL_MAP[selectedMetric.order[selectedMetric.order.length - 1]]?.label || selectedMetric.order[selectedMetric.order.length - 1]} ->`}</Legend>
            </Footer>
          )
        }
      </Body>
    </RegionHealthDistributionContainer>
  );
}

export default RegionHealthDistribution;