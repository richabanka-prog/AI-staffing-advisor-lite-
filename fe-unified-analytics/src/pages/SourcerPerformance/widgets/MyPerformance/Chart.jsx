import React from 'react';
import { renderToStaticMarkup } from "react-dom/server";

import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import {
  ChartContainer,
  Legend,
  LegendItem,
  LegendColor,
  LegendText,
} from './styles';

import ChartTooltip from '../../../../components/common/ChartTooltip';

const PerformanceChart = ({ data, selectedMetric }) => {
  const [metric1, metric2] = selectedMetric.key.split(" vs ");
  const [display1, display2] = selectedMetric.display.split(" vs ");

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
    },
    series: [
      {
        name: display1,
        data: data.series[metric1],
        color: '#525DC2',
        lineWidth: 2,
        marker: {
          enabled: false,
        },
      },
      ...(!!metric2 ? [{
        name: display2,
        data: data.series[metric2],
        color: '#90CAF9',
        lineWidth: 2,
        marker: {
          enabled: false,
        },
      }] : []),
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

        const p1 = this.points?.find((p) => p.series.name === display1);
        const p2 = this.points?.find((p) => p.series.name === display2);

        const multiSeriesList = [
          {
            label: display1,
            value: p1.y.toString(),
          },
          {
            label: display2,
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
    <ChartContainer>
      <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      <Legend>
        <LegendItem>
          <LegendColor color="#525DC2" />
          <LegendText>{display1}</LegendText>
        </LegendItem>
        {
          !!metric2 && (
            <LegendItem>
              <LegendColor color="#90CAF9" />
              <LegendText>{display2}</LegendText>
            </LegendItem>
          )
        }
      </Legend>
    </ChartContainer>
  );
};

export default PerformanceChart; 