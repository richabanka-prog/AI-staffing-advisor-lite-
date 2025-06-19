import React, { useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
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

import Button from '../../../../components/common/Button';
import Dropdown from '../../../../components/common/Dropdown';
import Title from '../../../../components/common/Title';

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const BiasMonitor = () => {
  const [selectedMetric, setSelectedMetric] = useState({ key: "Gender", display: "Gender" });
  const data = [
    { name: 'Female', y: 65, color: '#5C6BC0' },
    { name: 'Male', y: 20, color: '#4DCFE1' },
    { name: 'Non-binary', y: 10, color: '#64B4F6' },
    { name: 'Unknown', y: 5, color: '#7FC485' },
  ];

  const chartOptions = {
    chart: {
      type: 'pie',
      height: 250,
      width: 250,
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
        // innerSize: '70%',
      },
    },
    series: [{
      name: 'Distribution',
      colorByPoint: true,
      data: data,
    }],
    tooltip: {
      backgroundColor: '#FFFFFF',
      borderColor: '#E2E8F0',
      borderRadius: 8,
      padding: 12,
      style: {
        color: '#3D4759',
      },
      pointFormat: '{point.percentage:.1f}%',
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
            { key: "Gender", display: "Gender" },
            // { key: "Sourced-to-interview conversion", display: "Sourced-to-interview conversion" },
            // { key: "Sourced-to-offer conversion", display: "Sourced-to-offer conversion" }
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
          {data.map((item, index) => (
            <LegendItem key={index}>
              <LegendColor color={item.color} />
              <LegendText>{item.name} ({item.y}%)</LegendText>
            </LegendItem>
          ))}
        </Legend>
      </Content>
    </Container>
  );
};

export default BiasMonitor;
