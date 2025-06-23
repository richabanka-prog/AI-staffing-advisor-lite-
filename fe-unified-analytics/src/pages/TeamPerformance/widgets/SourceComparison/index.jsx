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

const tabs = [
  { title: 'Sourced vs Outreached', keys: ["sourced", "outreached"], display: ["Sourced", "Outreached"] },
  { title: 'Sourced vs Target', keys: ["sourced", "target"], display: ["Sourced", "Target"] },
  { title: 'Time to source', keys: ["time_to_source"], display: ["Time to source"] }
];

const SourceComparison = ({ data }) => {
  const [activeTab, setActiveTab] = useState(tabs[0]);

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
      ...(!!activeTab.display[1] ? [{
        name: activeTab.display[1],
        data: data.data.map(item => item[activeTab.keys[1].toLowerCase()]),
        color: '#C5CAE9',
      }] : []),
      {
        name: activeTab.display[0],
        data: data.data.map(item => item[activeTab.keys[0].toLowerCase()]),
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
        if (!activeTab.display?.[1]) {
          return renderToStaticMarkup(
            <ChartTooltip
              title={this.x}
              label={this.series.name}
              value={this.y.toString()}
            />
          );
        }

        const p1 = this.points?.find((p) => p.series.name === activeTab.display[0]);
        const p2 = this.points?.find((p) => p.series.name === activeTab.display[1]);

        const multiSeriesList = [
          {
            label: activeTab.display[0],
            value: p1.y.toString(),
          },
          {
            label: activeTab.display[1],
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
            key={tab.title}
            isActive={activeTab.title === tab.title}
            onClick={() => setActiveTab(tab)}
          >
            {tab?.title}
          </Tab>
        ))}
      </TabsContainer>

      <Content>
        <MetricsContainer>
          <MetricValue>{data.metrics[activeTab?.title]?.value}</MetricValue>
          <MetricLabel>{data.metrics[activeTab?.title]?.diff || ''}</MetricLabel>
        </MetricsContainer>

        <ChartContainer>
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        </ChartContainer>

        <Legend>
          <LegendItem>
            <LegendColor color="#6E78D9" />
            <LegendLabel>{activeTab.display[0]}</LegendLabel>
          </LegendItem>
          {
            !!activeTab.display?.[1] && (
              <LegendItem>
                <LegendColor color="#C5CAE9" />
                <LegendLabel>{activeTab.display[1]}</LegendLabel>
              </LegendItem>
            )
          }
        </Legend>

        <InsightBox>
          <Icon name="ai" />
          <InsightText>
            {data.insights[activeTab?.title]}
          </InsightText>
        </InsightBox>
      </Content>
    </Container>
  );
};

export default SourceComparison; 