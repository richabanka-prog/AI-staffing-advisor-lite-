import React, { useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { renderToStaticMarkup } from "react-dom/server";

import {
  RegionalPerformanceAnalysisContainer,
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

const RegionalPerformanceAnalysis = ({ data }) => {
  const [selectedMetric, setSelectedMetric] = useState({ key: "Sourced-to-screened conversion", display: "Sourced-to-screen conversion" });

  const series = [{
    name: selectedMetric.display,
    data: data.data.map(item => item[selectedMetric.key]),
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
      categories: data.data.map(item => item.Department),
    },
    yAxis: {
      title: {
        text: `${selectedMetric.display} (%)`,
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
    <RegionalPerformanceAnalysisContainer>
      <Header>
        <Title text="Regional performance analysis" />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "Sourced-to-screened conversion", display: "Sourced-to-screen conversion" },
            { key: "Sourced-to-interview conversion", display: "Sourced-to-interview conversion" },
            { key: "Sourced-to-offer conversion", display: "Sourced-to-offer conversion" }
          ]}
          selected={selectedMetric}
          onChange={(option) => setSelectedMetric(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
        {/* <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "Sourced-to-screen conversion", display: "Sourced-to-screen conversion" },
            { key: "Sourced-to-interview conversion", display: "Sourced-to-interview conversion" },
            { key: "Sourced-to-offer conversion", display: "Sourced-to-offer conversion" }
          ]}
          selected={selectedMetric}
          onChange={(option) => setSelectedMetric(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        /> */}
      </Header>

      <MetricsContainer>
        <MetricHeader>
          <MetricLabel>{data.summary.title}</MetricLabel>
          <MetricValue>{data.summary.value}</MetricValue>
          <ChangeIndicator>
            <Icon name={data.summary.changeIcon} />
            <span>{data.summary.change}</span>
          </ChangeIndicator>
        </MetricHeader>

        <ChartContainer>
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        </ChartContainer>

      </MetricsContainer>

    </RegionalPerformanceAnalysisContainer>
  );
};

export default RegionalPerformanceAnalysis;