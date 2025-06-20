import React, { useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { renderToStaticMarkup } from "react-dom/server";

import {
  Container,
  Header,
  MetricsContainer,
  MetricHeader,
  MetricLabel,
  MetricValue,
  ChangeIndicator,
  ChartContainer,
  InsightBox,
  InsightText,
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

const SourcingConversion = ({ data }) => {
  const [selectedMetric, setSelectedMetric] = useState({ key: "screened", display: "Sourced-to-screen conversion" });

  const chartOptions = {
    chart: {
      type: 'spline',
      height: 250,
      backgroundColor: 'transparent',
      style: {
        fontFamily: 'SF Pro Text, sans-serif',
      },
    },
    title: {
      text: '',
    },
    xAxis: {
      categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
      labels: {
        style: {
          color: '#6B7280',
          fontSize: '12px',
        },
      },
      tickLength: 0,
      lineColor: '#E2E8F0',
      gridLineWidth: 0,
    },
    yAxis: {
      title: {
        text: selectedMetric.display,
      },
      labels: {
        style: {
          color: '#6B7280',
          fontSize: '12px',
        },
      },
      gridLineColor: '#E2E8F0',
      gridLineDashStyle: 'Dot',
      gridLineWidth: 1,
      min: 0,
      // tickInterval: 5,
    },
    series: [
      {
        name: selectedMetric.display?.replaceAll("-", " "),
        data: data.series[selectedMetric.key],
        color: '#525DC2',
        lineWidth: 2,
        marker: {
          enabled: false,
        },
      },
    ],
    legend: {
      enabled: false,
    },
    credits: {
      enabled: false,
    },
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
  };

  return (
    <Container>
      <Header>
        <Title text="My sourcing conversion" />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "screened", display: "Sourced-to-screen conversion" },
            { key: "interview", display: "Sourced-to-interview conversion" },
            { key: "offer", display: "Sourced-to-offer conversion" }
          ]}
          selected={selectedMetric}
          onChange={(option) => setSelectedMetric(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
      </Header>

      <MetricsContainer>
        <MetricHeader>
          <MetricLabel>{selectedMetric.display?.replaceAll("-", " ")}</MetricLabel>
          <MetricValue>{data.current_month[selectedMetric.key]}%</MetricValue>
          <ChangeIndicator>
            <Icon name={data.last_month_delta[selectedMetric.key] > 0 ? "greenUp" : "redDown"} />
            <span>{data.last_month_delta[selectedMetric.key]}% from last month</span>
          </ChangeIndicator>
        </MetricHeader>

        <ChartContainer>
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        </ChartContainer>

      </MetricsContainer>

      <InsightBox>
        <Icon name="ai" />
        <InsightText>
          {data.insight}
        </InsightText>
      </InsightBox>
    </Container>
  );
};

export default SourcingConversion;
