import React, { useState } from 'react';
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
} from './styles';

import Title from '../../../../components/common/Title';
import Icon from '../../../../components/common/Icon';
import Dropdown from '../../../../components/common/Dropdown';
import ChartTooltip from '../../../../components/common/ChartTooltip';

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const DATA = [
  { source: "All sources", "Time to fill": 23.5, "Fill probability": 2.8, "Risk score": 3.5 },
  { source: "Joveo", "Time to fill": 23.5, "Fill probability": 2.8, "Risk score": 3.5 },
  { source: "Non Joveo", "Time to fill": 24.5, "Fill probability": 2.9, "Risk score": 3.6 },
]

const SourcePerformanceBreakdown = ({ data }) => {
  const [selectedMetrics, setSelectedMetrics] = useState([
    { key: "All sources", display: "All sources" },
    { key: "Time to fill", display: "Time to fill" },
  ]);

  const series = [{
    name: selectedMetrics[0].display,
    // data: data.data.map(item => item[selectedMetrics[0].key]),
    data: [23.5, 24.5],
    showInLegend: false,
  }]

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
      // categories: data.data.map(item => item.Department),
      categories: ["Joveo", "Non Joveo"],
    },
    yAxis: {
      title: {
        text: `${selectedMetrics[0].display} (%)`,
      },
      gridLineWidth: 0.5,
      gridLineColor: '#E0E0E0',
      gridLineDashStyle: 'ShortDash',
      max: 100,
      tickInterval: 20,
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
            value={this.y.toString()}
          />
        );
      },
    },
    credits: {
      enabled: false,
    },
  };

  return (
    <SourcePerformanceBreakdownContainer>
      <Header>
        <Title text="Source performance breakdown" />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "All sources", display: "All sources" },
            { key: "Joveo", display: "Joveo" },
            { key: "Non Joveo", display: "Non Joveo" }
          ]}
          selected={selectedMetrics[0]}
          onChange={(option) => setSelectedMetrics(metrics => [option, metrics[1]])}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "Time to fill", display: "Time to fill" },
            { key: "Fill probability", display: "Fill probability" },
            { key: "Risk score", display: "Risk score" }
          ]}
          selected={selectedMetrics[1]}
          onChange={(option) => setSelectedMetrics(metrics => [metrics[0], option])}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
      </Header>

      <MetricsContainer>
        <MetricHeader>
          <MetricLabel>Avg time to fill for all sources</MetricLabel>
          <MetricValue>23.5 days</MetricValue>
          <ChangeIndicator>
            <Icon name="greenDown" />
            <span>2 days from last month</span>
          </ChangeIndicator>
        </MetricHeader>

        <ChartContainer>
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        </ChartContainer>

      </MetricsContainer>

    </SourcePerformanceBreakdownContainer>
  );
};

export default SourcePerformanceBreakdown;