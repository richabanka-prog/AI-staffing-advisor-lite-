import React, { useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import {
  Container,
  Header,
  ChartContainer,
} from './styles';

import Title from '../../../../components/common/Title';
import Dropdown from '../../../../components/common/Dropdown';

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const PeriodOverPeriod = () => {
  const [selectedMetric, setSelectedMetric] = useState({ key: "Engagement score", display: "Engagement score" });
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
      tickLength: 0,
      lineColor: '#E2E8F0',
      gridLineWidth: 0,
    },
    yAxis: {
      title: {
        text: '',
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
      max: 25,
      tickInterval: 5,
    },
    series: [
      {
        name: 'Sourced',
        data: [10, 8.5, 8, 11, 8, 8],
        color: '#525DC2',
        lineWidth: 2,
        marker: {
          enabled: false,
        },
      },
      {
        name: 'Target',
        data: [10, 11, 7.5, 10.5, 12, 10],
        color: '#90CAF9',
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
      backgroundColor: '#FFFFFF',
      borderColor: '#E2E8F0',
      borderRadius: 8,
      padding: 12,
      style: {
        color: '#3D4759',
      },
      shared: true,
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
            { key: "Engagement score", display: "Engagement score" },
            { key: "Email/SMS sent", display: "Email/SMS sent" },
            { key: "Open rate", display: "Open rate" },
            { key: "Response rate", display: "Response rate" }
          ]}
          selected={selectedMetric}
          onChange={(option) => setSelectedMetric(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
      </Header>

      {/* <MetricsContainer> */}
      {/* <MetricHeader>
          <MetricLabel>Sourced to screen conversion</MetricLabel>
          <MetricValue>71%</MetricValue>
          <ChangeIndicator>
            <Icon name="greenUp" />
            <span>3% from last month</span>
          </ChangeIndicator>
        </MetricHeader> */}

      <ChartContainer>
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      </ChartContainer>

      {/* </MetricsContainer> */}

      {/* <InsightBox>
        <Icon name="ai" />
        <InsightText>
          Conversion rate is stable but trending slightly down. Audit recent outreach messages and candidate profiles to identify mismatch. Optimize for role fit earlier in the funnel to lift screening conversions.
        </InsightText>
      </InsightBox> */}
    </Container>
  );
};

export default PeriodOverPeriod;
