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

const tabs = ['Sourced vs outreached', 'Sourced vs Target', 'Time to source'];

const SourceComparison = ({ data }) => {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  const [metric1, metric2] = activeTab.split(' vs ');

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
      categories: data.data.map(item => item.department),
      lineColor: '#929AAF',
      lineWidth: 1,
      labels: {
        style: {
          color: '#777777',
          fontSize: '12px',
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
        },
      },
      tickAmount: 8,
    },
    plotOptions: {
      column: {
        groupPadding: 0.4,
        pointPadding: 0.2,
        borderWidth: 0,
        stacking: 'normal',
      },
    },
    // series: [
    //   {
    //     name: metric1,
    //     data: data.data.map(item => item[metric1.toLowerCase()]),
    //     color: '#6E78D9',
    //   },
    //   ...(!!metric2 ? [{
    //     name: metric2,
    //     data: data.data.map(item => item[metric2.toLowerCase()]),
    //     color: '#C5CAE9',
    //   }] : [])
    // ],
    series: [
      ...(!!metric2 ? [{
        name: metric2,
        data: data.data.map(item => item[metric2.toLowerCase()]),
        color: '#C5CAE9',
      }] : []),
      {
        name: metric1,
        data: data.data.map(item => item[metric1.toLowerCase()]),
        color: '#6E78D9',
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
        if (!metric2) {
          return renderToStaticMarkup(
            <ChartTooltip
              title={this.x}
              label={this.series.name}
              value={this.y.toString()}
            />
          );
        }

        const p1 = this.points?.find((p) => p.series.name === metric1);
        const p2 = this.points?.find((p) => p.series.name === metric2);

        const multiSeriesList = [
          {
            label: metric1,
            value: p1.y.toString(),
          },
          {
            label: metric2,
            value: p2.y.toString(),
          },
        ];

        return renderToStaticMarkup(
          <ChartTooltip
            title={this.x}
            multiSeriesList={multiSeriesList}
          />
        );
      },
    },
  };

  return (
    <Container>
      <TabsContainer>
        {tabs.map((tab, index) => (
          <Tab
            key={tab}
            isActive={activeTab === tab}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </Tab>
        ))}
      </TabsContainer>

      <Content>
        <MetricsContainer>
          <MetricValue>{data.metrics[activeTab].value}</MetricValue>
          <MetricLabel>{data.metrics[activeTab]?.diff || ''}</MetricLabel>
        </MetricsContainer>

        <ChartContainer>
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        </ChartContainer>

        <Legend>
          <LegendItem>
            <LegendColor color="#6E78D9" />
            <LegendLabel>{metric1}</LegendLabel>
          </LegendItem>
          {
            !!metric2 && (
              <LegendItem>
                <LegendColor color="#C5CAE9" />
                <LegendLabel>{metric2}</LegendLabel>
              </LegendItem>
            )
          }
        </Legend>

        <InsightBox>
          <Icon name="ai" />
          <InsightText>
            {data.insights}
          </InsightText>
        </InsightBox>
      </Content>
    </Container>
  );
};

export default SourceComparison; 