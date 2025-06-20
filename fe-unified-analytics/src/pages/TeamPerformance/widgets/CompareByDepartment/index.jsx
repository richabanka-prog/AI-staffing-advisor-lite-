import React, { useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { renderToStaticMarkup } from 'react-dom/server';

import {
  Container,
  Header,
  ChartContainer,
} from './styles';

import Title from "../../../../components/common/Title";
import Dropdown from "../../../../components/common/Dropdown";
import ChartTooltip from '../../../../components/common/ChartTooltip';

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const departments = [
  'Laboratory',
  'Physicians',
  'Nursing',
  'Pharmacy',
  'Medical Technologists',
  'Radiologic Technologists',
  'Occupational Therapists',
  'Physician Assistants',
];

const data = [60, 70, 70, 70, 75, 82, 48, 90];

const SourcingQuality = () => {
  const [selectedMetric, setSelectedMetric] = useState({ key: "Engagement score", display: "Engagement score" });

  const chartOptions = {
    chart: {
      type: 'column',
      height: 220,
      backgroundColor: 'transparent',
    },
    title: {
      text: null,
    },
    xAxis: {
      categories: departments,
    },
    yAxis: {
      title: null,
      gridLineWidth: 0.5,
      gridLineColor: '#E0E0E0',
      gridLineDashStyle: 'ShortDash',
      max: 100,
      tickInterval: 20,
    },
    plotOptions: {
      column: {
        borderRadius: 5,
        pointWidth: 16,
        color: '#6E78D9',
      },
    },
    series: [{
      name: selectedMetric,
      data: data,
      showInLegend: false,
    }],
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      shared: true,
      formatter: function () {
        console.log("this", this)
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.x}
            label={this.series.name.key}
            value={this.y.toString()}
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
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "Engagement score", display: "Engagement score" },
            { key: "Email/SMS sent", display: "Email/SMS sent" },
            { key: "Open rate", display: "Open rate" },
            { key: "Response rate", display: "Response rate" },
          ]}
          selected={selectedMetric}
          onChange={(option) => setSelectedMetric(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
        <Title text="by department" />
      </Header>

      <ChartContainer>

        <HighchartsReact
          highcharts={Highcharts}
          options={chartOptions}
        />
      </ChartContainer>
    </Container>
  );
};

export default SourcingQuality; 