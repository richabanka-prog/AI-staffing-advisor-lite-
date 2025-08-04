import { useState, useMemo, useEffect } from "react";

import {
  HealthDistributionContainer,
  FiltersContainer,
  Tab,
  TabsContainer,
  Body,
  Header,
  ChartContainer,
  Footer,
  Legend,
  Info,
} from "./styles";

import Chart from "../../../../components/common/Chart";
import Dropdown from "../../../../components/common/Dropdown";
import Title from "../../../../components/common/Title";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";

import { constructChart } from "./helpers";

const tabs = [
  { title: "Job health distribution", key: "job" },
  { title: "Region health distribution", key: "region" },
]

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh"
};

const HealthDistribution = ({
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
    <HealthDistributionContainer isEmpty={!chartOptions || !data?.length}>
      <TabsContainer>
        {tabs.map((tab) => (
          <Tab
            key={tab.title}
            isActive={activeTab.title === tab.title}
            onClick={() => handleTabChange(tab)}
          >
            {tab?.title}
          </Tab>
        ))}
      </TabsContainer>
      <Header>
        <FiltersContainer>
          <Title text="View by" />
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
          {/* {
              activeTab.title === tabs[0].title && (
                <>
                  <Dropdown
                    idKey="display"
                    valueKey="display"
                    options={[
                      { key: "ORDER_CATEGORY", display: "Job category", type: "average", suffix: "days" },
                      { key: "REGION", display: "Region", type: "percentage", suffix: "%" },
                      { key: "COST_CENTER", display: "Cost centres", type: "percentage", suffix: "%" },
                      { key: "BRANCH_NAME", display: "Branch", type: "percentage", suffix: "%" },
                      { key: "ORDER_TYPE", display: "Job type", type: "percentage", suffix: "%" },
                      { key: "ORDER_TYPE", display: "Client", type: "percentage", suffix: "%" }
                    ]}
                    selected={selectedDimension}
                    onChange={(option) => setSelectedDimension(option)}
                    customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                  />
                  <Dropdown
                    idKey="display"
                    valueKey="display"
                    options={[
                      { key: "DIFFICULTY_SCORE", display: "Risk", type: "percentage", suffix: "%", labelKey: "RISK_GROUP_LABEL", order: RISK_ORDER },
                      { key: "NEXT_HIRE_FILLED_IN_30_DAYS_PREDICTED", display: "Fill probability", type: "percentage", suffix: "%", labelKey: "NEXT_HIRE_FILLED_IN_30_DAYS_LABEL", order: FILL_PROBABILITY_ORDER },
                      { key: "NEXT_HIRE_TIME_TO_FILL_PREDICTED", display: "Time to fill", type: "average", suffix: "days", labelKey: "NEXT_HIRE_TIME_TO_FILL_LABEL", order: TIME_TO_FILL_ORDER },
                    ]}
                    selected={selectedMetric}
                    onChange={(option) => setSelectedMetric(option)}
                    customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                  />
                </>
              )
            }
            {
              activeTab.title === tabs[1].title && (
                <>
                  <Dropdown
                    idKey="display"
                    valueKey="display"
                    options={[
                      { key: "Client", display: "Client", type: "average", suffix: "days" },
                      { key: "Cost_Center", display: "Cost center", type: "percentage", suffix: "%" },
                    ]}
                    selected={selectedDimension}
                    onChange={(option) => setSelectedDimension(option)}
                    customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                  />
                  <Dropdown
                    idKey="display"
                    valueKey="display"
                    options={[
                      { key: "DIFFICULTY_SCORE", display: "Risk", type: "percentage", suffix: "%", labelKey: "RISK_GROUP_LABEL", order: RISK_ORDER },
                      { key: "NEXT_HIRE_FILLED_IN_30_DAYS_PREDICTED", display: "Fill probability", type: "percentage", suffix: "%", labelKey: "NEXT_HIRE_FILLED_IN_30_DAYS_LABEL", order: FILL_PROBABILITY_ORDER },
                      { key: "NEXT_HIRE_TIME_TO_FILL_PREDICTED", display: "Time to fill", type: "average", suffix: "days", labelKey: "NEXT_HIRE_TIME_TO_FILL_LABEL", order: TIME_TO_FILL_ORDER },
                    ]}
                    selected={selectedMetric}
                    onChange={(option) => setSelectedMetric(option)}
                    customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
                  />
                </>
              )
            } */}
        </FiltersContainer>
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
      </Body>
      {/* {
        !!chartOptions && (
          <Footer>
            <Legend>{`${RISK_LABEL_MAP[selectedMetric.order[0]]?.label || selectedMetric.order[0]} to ${RISK_LABEL_MAP[selectedMetric.order[selectedMetric.order.length - 1]]?.label || selectedMetric.order[selectedMetric.order.length - 1]} ->`}</Legend>
          </Footer>
        )
      } */}
    </HealthDistributionContainer>
  );
}

export default HealthDistribution;