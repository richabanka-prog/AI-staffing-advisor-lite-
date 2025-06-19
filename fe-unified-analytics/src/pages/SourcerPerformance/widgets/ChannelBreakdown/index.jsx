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
  InsightBox,
  InsightText,
} from './styles';

import Dropdown from '../../../../components/common/Dropdown';
import Title from '../../../../components/common/Title';
import Icon from '../../../../components/common/Icon';

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const ChannelBreakdown = () => {
  const [selectedMetric, setSelectedMetric] = useState({ key: "Sourced", display: "Sourced" });
  const data = [
    { name: 'LinkedIn', y: 65, color: '#5C6BC0' },
    { name: 'Indeed resume database', y: 20, color: '#4DCFE1' },
    { name: 'Internal database', y: 10, color: '#64B4F6' },
    { name: 'Academic institutions', y: 5, color: '#7FC485' },
  ];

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
        <Title text="Channel breakdown by" />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "Sourced", display: "Sourced" },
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
          <Legend>
            {data.map((item, index) => (
              <LegendItem key={index}>
                <LegendColor color={item.color} />
                <LegendText>{item.name} ({item.y}%)</LegendText>
              </LegendItem>
            ))}
          </Legend>
        </ChartContainer>
        <InsightBox>
          <Icon name="ai" />
          <InsightText>
            Indeed accounts for 29% of sourcing but delivers 40% higher hire rate than LinkedIn, shifting 15% of LinkedIn’s budget to Indeed could yield 12 more hires/month at 30% lower cost.
          </InsightText>
        </InsightBox>
      </Content>
    </Container>
  );
};

export default ChannelBreakdown;
