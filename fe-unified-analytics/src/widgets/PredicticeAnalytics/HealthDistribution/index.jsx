import { useState, useMemo, useEffect } from "react";
import { renderToStaticMarkup } from "react-dom/server";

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

import Chart from "../../../components/common/Chart";
import Dropdown from "../../../components/common/Dropdown";
import Title from "../../../components/common/Title";
import ChartTooltip from "../../../components/common/ChartTooltip";

import clientHealthData from "../../../pages/PredictiveAnalytics/client_health_status.csv";
import costCenterHealthData from "../../../pages/PredictiveAnalytics/cost_center_health_status.csv";
import { getHealthSeries, getJobSeries } from "./helpers";
import { RISK_LABEL_MAP } from "../../../pages/PredictiveAnalytics/constants";

const tabs = [
  { title: "Job health distribution" },
  { title: "Region health distribution" },
]

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const RISK_ORDER = [
  "VERY_HIGH_RISK",
  "HIGH_RISK",
  "MEDIUM_RISK",
  "LOW_RISK",
  "VERY_LOW_RISK"
]

const FILL_PROBABILITY_ORDER = [
  "DOUBTFUL",
  "SLIGHTLY POSSIBLE",
  "POSSIBLE",
  "HIGLY POSSIBLE",
  "EXTERMLY POSSIBLE"
]

const TIME_TO_FILL_ORDER = [
  "More than 2 Months",
  "2 Months",
  "1 Month",
  "2 Weeks",
  "1 Week",
]

const HEALTH_ORDER = [
  "Critical",
  "Poor",
  "Fair",
  "Good",
  "Excellent",
]

const HealthDistribution = ({ data }) => {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [selectedDimension, setSelectedDimension] = useState({ key: "ORDER_CATEGORY", display: "Job category", type: "average", suffix: "days" });
  const [selectedMetric, setSelectedMetric] = useState({ key: "DIFFICULTY_SCORE", display: "Risk", type: "percentage", suffix: "%", labelKey: "RISK_GROUP_LABEL", order: RISK_ORDER });

  const categories = useMemo(() => {
    if (activeTab.title === tabs[0].title) {
      return [...new Set(data.map((item) => item[selectedDimension.key]))].filter(Boolean);
    } else if (activeTab.title === tabs[1].title) {
      if (selectedDimension.key === "Client") {
        return [...new Set(clientHealthData.map((item) => item[selectedDimension.key]))].filter(Boolean);
      } else if (selectedDimension.key === "Cost_Center") {
        return [...new Set(costCenterHealthData.map((item) => item[selectedDimension.key]))].filter(Boolean);
      }
    }
  }, [data, selectedDimension.key, clientHealthData, costCenterHealthData, activeTab.title]);

  const series = useMemo(() => {
    if (activeTab.title === tabs[0].title) {
      return getJobSeries({
        categories,
        data,
        selectedDimension,
        selectedMetric,
      });
    } else if (activeTab.title === tabs[1].title) {
      return getHealthSeries({
        clientHealthData,
        costCenterHealthData,
        selectedDimension,
        selectedMetric,
      });
    }
  }, [data, selectedDimension.key, selectedMetric.key, JSON.stringify(categories), activeTab.title, clientHealthData, costCenterHealthData]);

  const chartOptions = useMemo(() => {
    return {
      chart: {
        type: 'bar',
        height: 300,
        scrollablePlotArea: {
          minHeight: series?.[0]?.data?.length * 30,
          opacity: 1
        }
      },
      credits: {
        enabled: false,
      },
      title: {
        text: "",
      },
      tooltip: {
        useHTML: true,
        backgroundColor: "rgba(31, 31, 31, 0.9)",
        formatter: function () {
          return renderToStaticMarkup(
            <ChartTooltip
              title={this.x}
              label={this.series.name}
              value={`${this.y.toFixed(2)}% jobs`}
            />
          );
        },
      },
      xAxis: {
        title: {
          enabled: false,
        },
        type: "category",
        categories,
        gridLineWidth: 0,
      },
      yAxis: {
        title: {
          enabled: false,
        },
        min: 0,
        max: 100,
        zIndex: 1,
        gridLineWidth: 0,
      },
      legend: {
        enabled: false
      },
      plotOptions: {
        series: {
          stacking: activeTab.title === tabs[0].title ? 'normal' : null,
        },
        bar: {
          borderRadius: '6px',
          pointWidth: 30,
          states: {
            inactive: {
              enabled: false
            }
          }
        }
      },
      series
    }
  }, [JSON.stringify(series), JSON.stringify(categories), activeTab.title]);

  useEffect(() => {
    if (activeTab.title === tabs[0].title) {
      setSelectedDimension({ key: "ORDER_CATEGORY", display: "Job category", type: "average", suffix: "days" });
      setSelectedMetric({ key: "DIFFICULTY_SCORE", display: "Risk", type: "percentage", suffix: "%", labelKey: "RISK_GROUP_LABEL", order: RISK_ORDER });
    } else if (activeTab.title === tabs[1].title) {
      setSelectedDimension({ key: "Client", display: "Client", type: "average", suffix: "days" });
      setSelectedMetric({ key: "Health_Status", display: "Risk", type: "percentage", suffix: "%", labelKey: "Health_Status_Label", order: HEALTH_ORDER });
    }
  }, [activeTab.title])

  return (
    <HealthDistributionContainer>
      <TabsContainer>
        {tabs.map((tab) => (
          <Tab
            key={tab.title}
            isActive={activeTab.title === tab.title}
            onClick={() => setActiveTab(tab)}
          >
            {tab?.title}
          </Tab>
        ))}
      </TabsContainer>
      <Body>
        <Header>
          <FiltersContainer>
            <Title text="View by" />
            {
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
                      { key: "ORDER_TYPE", display: "Job type", type: "percentage", suffix: "%" }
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
              )
            }
          </FiltersContainer>
          {
            activeTab.title === tabs[1].title && (
              <Info>{`Showing overall health for ${selectedDimension.display}`}</Info>
            )
          }
        </Header>
        <ChartContainer>
          <Chart options={chartOptions} />
        </ChartContainer>
      </Body>
      <Footer>
        <Legend>{`${RISK_LABEL_MAP[selectedMetric.order[0]]?.label || selectedMetric.order[0]} to ${RISK_LABEL_MAP[selectedMetric.order[selectedMetric.order.length - 1]]?.label || selectedMetric.order[selectedMetric.order.length - 1]} ->`}</Legend>
      </Footer>
    </HealthDistributionContainer>
  );
}

export default HealthDistribution;