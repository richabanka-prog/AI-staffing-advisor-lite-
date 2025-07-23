import React, { useState, useMemo } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { renderToStaticMarkup } from "react-dom/server";

import {
  SourcePerformanceBreakdownContainer,
  Header,
  MetricsContainer,
  MetricHeader,
  MetricLabel,
  MetricValue,
  ChangeIndicator,
  ChartContainer,
  TabsContainer,
  Tab,
} from './styles';

import Title from '../../../../../../components/common/Title';
import Icon from '../../../../../../components/common/Icon';
import Dropdown from '../../../../../../components/common/Dropdown';
import ChartTooltip from '../../../../../../components/common/ChartTooltip';

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const tabs = [
  { title: "Sponsored", key: "Joveo", },
  { title: "Non sponsored", key: "Non Joveo" },
]

const SPONSORED_METRICS = [
  { key: "JOVEO_CLICKS", display: "Clicks" },
  { key: "JOVEO_APPLIES", display: "Applies" },
  { key: "JOVEO_SPEND", display: "Spend" }
]

const SourcePerformanceBreakdown = ({ data, onSourceChange }) => {
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [selectedMetric, setSelectedMetric] = useState({ key: "NEXT_HIRE_TIME_TO_FILL_PREDICTED", display: "Time to fill", type: "average", suffix: "days" })

  const filteredData = useMemo(() => {
    return data.filter(item => item.SOURCE_TYPE === activeTab.key)
  }, [data, activeTab])

  const categories = useMemo(() => {
    if (activeTab.key === tabs[0].key) {
      return [...new Set(filteredData.map(item => item.JOVEO_PUBLISHER_FAMILY))].filter(Boolean)
    }
    return [...new Set(filteredData.map(item => item.SOURCE))].filter(Boolean)
  }, [filteredData, activeTab.title])

  const series = useMemo(() => {
    const sourceKey = activeTab.key === tabs[0].key ? "JOVEO_PUBLISHER_FAMILY" : "SOURCE"
    return [{
      name: selectedMetric.display,
      data: categories
        .map(category => filteredData.filter(item => item[sourceKey] === category)
          .reduce((acc, item) => acc + parseFloat(item[selectedMetric.key]), 0) / filteredData.filter(item => item[sourceKey] === category).length)
        .map(item => selectedMetric.type === "average" ? Math.ceil(item) : (+item * 100)),
    }]
  }, [filteredData, selectedMetric, categories])

  const chartOptions = {
    chart: {
      type: 'column',
      height: 280,
      backgroundColor: 'transparent',
    },
    title: {
      text: null,
    },
    xAxis: {
      categories,
    },
    yAxis: {
      title: {
        text: `${selectedMetric.display}`,
      },
      gridLineWidth: 0.5,
      gridLineColor: '#E0E0E0',
      gridLineDashStyle: 'ShortDash',
    },
    plotOptions: {
      column: {
        borderRadius: 5,
        pointWidth: 16,
        color: '#6E78D9',
      },
    },
    series,
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      shared: true,
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.x}
            label={this.series.name}
            value={this.y.toFixed(2)}
          />
        );
      },
    },
    credits: {
      enabled: false,
    },
    legend: {
      enabled: false,
    },
  };

  const metrics = useMemo(() => {
    if (activeTab.key === tabs[0].key) {
      return [
        {
          name: selectedMetric.display,
          value: ((filteredData.reduce((acc, item) => acc + parseFloat(item[selectedMetric.key]), 0) / filteredData.length) * 100).toFixed(2),
        },
        ...SPONSORED_METRICS.map(metric => ({
          name: metric.display,
          value: ((filteredData.reduce((acc, item) => acc + (parseFloat(item[metric.key]) || 0), 0))),
        })),
      ]
    }
    return [
      {
        name: selectedMetric.display,
        value: ((filteredData.reduce((acc, item) => acc + parseFloat(item[selectedMetric.key]), 0) / filteredData.length) * 100).toFixed(2),
      },
    ]
  }, [activeTab, selectedMetric, filteredData])

  return (
    <SourcePerformanceBreakdownContainer>
      <Header>
        {/* <Title text="Source performance breakdown" /> */}
        <TabsContainer>
          {tabs.map((tab) => (
            <Tab
              key={tab.title}
              isActive={activeTab.title === tab.title}
              onClick={() => {
                setActiveTab(tab)
                onSourceChange(tab.title)
              }}
            >
              {tab?.title}
            </Tab>
          ))}
        </TabsContainer>
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "NEXT_HIRE_TIME_TO_FILL_PREDICTED", display: "Time to fill", type: "average", suffix: "days" },
            { key: "NEXT_HIRE_FILLED_IN_30_DAYS_PREDICTED", display: "Fill probability", type: "percentage", suffix: "%" },
            { key: "DIFFICULTY_SCORE", display: "Risk score", type: "percentage", suffix: "%" }
          ]}
          selected={selectedMetric}
          onChange={(option) => setSelectedMetric(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
      </Header>

      <MetricsContainer>
        {
          metrics.map(item => (
            <MetricHeader key={item.name}>
              <MetricLabel>{item.name}</MetricLabel>
              <MetricValue>{typeof item.value === "number" ? Math.ceil(item.value).toLocaleString() : `${item.value}%`}</MetricValue>
            </MetricHeader>
          ))
        }
      </MetricsContainer>
      <ChartContainer>
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      </ChartContainer>


    </SourcePerformanceBreakdownContainer>
  );
};

export default SourcePerformanceBreakdown;