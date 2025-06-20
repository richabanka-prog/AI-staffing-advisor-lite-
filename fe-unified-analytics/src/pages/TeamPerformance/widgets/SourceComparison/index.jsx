import React, { useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { renderToStaticMarkup } from 'react-dom/server';

import {
  Container,
  TabsContainer,
  Tab,
  Content,
  MetricsContainer,
  MetricValue,
  MetricLabel,
  ChartContainer,
  Legend,
  LegendItem,
  LegendColor,
  LegendLabel,
  InsightBox,
  InsightText,
} from './styles';

import Icon from '../../../../components/common/Icon';
import ChartTooltip from '../../../../components/common/ChartTooltip';

const tabs = ['Sourced vs outreached', 'Sourced vs target', 'Time to source'];

const chartData = {
  categories: [
    'Laboratory',
    'Physicians',
    'Nursing',
    'Pharmacy',
    'Medical Technologists',
    'Radiologic Technologists',
    'Occupational Therapists',
    'Physician Assistants',
    'Respiratory Therapists',
    'Dietary',
  ],
  sourced: [80, 90, 115, 50, 45, 40, 30, 50, 45, 35],
  outreached: [30, 45, 50, 35, 30, 25, 30, 35, 25, 35],
};

const SourceComparison = () => {
  const [activeTab, setActiveTab] = useState(0);

  const chartOptions = {
    chart: {
      type: 'column',
      height: 245,
      backgroundColor: 'transparent',
    },
    title: {
      text: null,
    },
    xAxis: {
      categories: chartData.categories,
      lineColor: '#929AAF',
      lineWidth: 1,
      labels: {
        style: {
          color: '#777777',
          fontSize: '12px',
          // fontFamily: 'SF Pro Text',
        },
      },
    },
    yAxis: {
      title: {
        text: null,
      },
      gridLineColor: '#E0E0E0',
      gridLineDashStyle: 'Dot',
      labels: {
        style: {
          color: '#777777',
          fontSize: '12px',
          // fontFamily: 'SF Pro Text',
        },
      },
      tickAmount: 8,
      max: 160,
    },
    plotOptions: {
      column: {
        groupPadding: 0.4,
        pointPadding: 0.2,
        borderWidth: 0,
        stacking: 'normal',
      },
    },
    series: [
      {
        name: 'Sourced',
        data: chartData.sourced,
        color: '#6E78D9',
      },
      {
        name: 'Outreached',
        data: chartData.outreached,
        color: '#C5CAE9',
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

        // const p1 = this.points?.find((p) => p.series.name === display1);
        // const p2 = this.points?.find((p) => p.series.name === display2);

        // const multiSeriesList = [
        //   {
        //     label: display1,
        //     value: p1.y.toString(),
        //   },
        //   {
        //     label: display2,
        //     value: p2.y.toString(),
        //   },
        // ];

        // return renderToStaticMarkup(
        //   <ChartTooltip
        //     title={this.x}
        //     multiSeriesList={multiSeriesList}
        //   />
        // );
      },
    },
  };

  return (
    <Container>
      <TabsContainer>
        {tabs.map((tab, index) => (
          <Tab
            key={index}
            isActive={activeTab === index}
            onClick={() => setActiveTab(index)}
          >
            {tab}
          </Tab>
        ))}
      </TabsContainer>

      <Content>
        <MetricsContainer>
          <MetricValue>320 /960</MetricValue>
          <MetricLabel>58% sourcing goal achieved</MetricLabel>
        </MetricsContainer>

        <ChartContainer>
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        </ChartContainer>

        <Legend>
          <LegendItem>
            <LegendColor color="#6E78D9" />
            <LegendLabel>Sourced</LegendLabel>
          </LegendItem>
          <LegendItem>
            <LegendColor color="#C5CAE9" />
            <LegendLabel>Outreached</LegendLabel>
          </LegendItem>
        </Legend>

        <InsightBox>
          <Icon name="ai" />
          <InsightText>
            Nursing achieves 82% outreach-to-source conversion vs 68% average. Replicate their messaging templates to boost Physicians from 68% to 75%+, 15 more qualified candidates/month.
          </InsightText>
        </InsightBox>
      </Content>
    </Container>
  );
};

export default SourceComparison; 