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
} from './styles';

import Dropdown from '../../../../components/common/Dropdown';
import Title from '../../../../components/common/Title';
import ChartTooltip from '../../../../components/common/ChartTooltip';

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const COLORS = [
  '#5C6BC0',
  '#4DCFE1',
  '#64B4F6',
  '#7FC485',
];

const BiasMonitor = ({ data }) => {
  const [selectedMetric, setSelectedMetric] = useState({ key: "gender", display: "Gender" });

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
        <Title text="Bias monitor" />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "gender", display: "Gender" },
            { key: "age_group", display: "Age group" },
            { key: "ethnicity", display: "Ethnicity" },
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
        </ChartContainer>
        <Legend>
          {
            Object.entries(data[selectedMetric.key]).map(([key, value], index) => (
              <LegendItem key={index}>
                <LegendColor color={COLORS[index % COLORS.length]} />
                <LegendText>{key} ({value}%)</LegendText>
              </LegendItem>
            ))
          }
        </Legend>
      </Content>
    </Container>
  );
};

export default BiasMonitor;
