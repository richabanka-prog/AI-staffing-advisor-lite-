import React, { useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { renderToStaticMarkup } from "react-dom/server";

import {
  Container,
  Header,
  Content,
  ChartContainer,
  Legend,
  LegendItem,
  LegendColor,
  LegendText,
  InsightBox,
  InsightText,
} from './styles';

import Dropdown from '../../../../components/common/Dropdown';
import Title from '../../../../components/common/Title';
import Icon from '../../../../components/common/Icon';
import ChartTooltip from '../../../../components/common/ChartTooltip';

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const COLORS = [
  '#525DC2',
  '#7CE0F0',
  '#85CB8B',
  '#7681E8',
  '#649EF5'
];

const ChannelBreakdown = ({ data }) => {
  const [selectedMetric, setSelectedMetric] = useState({ key: "Sourced", display: "Sourced" });

  const chartOptions = {
    chart: {
      type: 'pie',
      height: 220,
      width: 220,
      backgroundColor: 'transparent',
    },
    title: {
      text: '',
    },
    plotOptions: {
      pie: {
        allowPointSelect: false,
        cursor: 'pointer',
        dataLabels: {
          enabled: false,
        },
        showInLegend: false,
        borderWidth: 0,
        states: {
          hover: {
            brightness: 0.1,
          },
        },
      },
    },
    series: [{
      name: selectedMetric.display,
      colorByPoint: true,
      data: Object.entries(data[selectedMetric.key]).map(([key, value], index) => ({
        name: key,
        y: value,
        color: COLORS[index % COLORS.length],
      })),
    }],
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      shared: true,
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.series.name}
            label={this.point.name}
            value={`${this.point.y.toString()}%`}
          />
        );
      },
    },
    credits: {
      enabled: false,
    },
  };

  return (
    <Container>
      <Header>
        <Title text="Channel breakdown by" />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "Sourced", display: "Sourced" },
            { key: "Hired", display: "Hired" },
          ]}
          selected={selectedMetric}
          onChange={(option) => setSelectedMetric(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
      </Header>
      <Content>
        <ChartContainer>
          <HighchartsReact
            highcharts={Highcharts}
            options={chartOptions}
          />
          <Legend>
            {Object.entries(data[selectedMetric.key]).map(([key, value], index) => (
              <LegendItem key={index}>
                <LegendColor color={COLORS[index % COLORS.length]} />
                <LegendText>{key} ({value}%)</LegendText>
              </LegendItem>
            ))}
          </Legend>
        </ChartContainer>
        <InsightBox>
          <Icon name="ai" />
          <InsightText>
            {data.insight}
          </InsightText>
        </InsightBox>
      </Content>
    </Container>
  );
};

export default ChannelBreakdown;
