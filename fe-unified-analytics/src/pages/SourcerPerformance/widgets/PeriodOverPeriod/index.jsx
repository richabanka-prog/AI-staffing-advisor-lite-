import React, { useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { renderToStaticMarkup } from "react-dom/server";

import {
  Container,
  Header,
  ChartContainer,
} from './styles';

import Title from '../../../../components/common/Title';
import Dropdown from '../../../../components/common/Dropdown';
import ChartTooltip from '../../../../components/common/ChartTooltip';

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const PeriodOverPeriod = ({ data }) => {
  const [selectedMetric, setSelectedMetric] = useState({ key: "engagement_score", display: "Engagement score" });
  const chartOptions = {
    chart: {
      type: 'spline',
      height: 280,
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
      title: {
        text: 'Months',
      },
      tickLength: 0,
      lineColor: '#E2E8F0',
      gridLineWidth: 0,
    },
    yAxis: {
      title: {
        text: ["open_rate", "response_rate"].includes(selectedMetric.key) ? `${selectedMetric.display}%` : selectedMetric.display,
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
        name: selectedMetric.display,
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
        <Title text="Period over period comparison by" />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "engagement_score", display: "Engagement score" },
            { key: "email_sms_sent", display: "Email/SMS sent" },
            { key: "open_rate", display: "Open rate" },
            { key: "response_rate", display: "Response rate" }
          ]}
          selected={selectedMetric}
          onChange={(option) => setSelectedMetric(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
      </Header>

      <ChartContainer>
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      </ChartContainer>

    </Container>
  );
};

export default PeriodOverPeriod;
