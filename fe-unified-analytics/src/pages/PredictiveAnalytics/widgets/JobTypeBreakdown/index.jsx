
import React, { useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { renderToStaticMarkup } from "react-dom/server";

import {
  JobTypeBreakdownContainer,
  Header,
  Body,
  ChartContainer,
} from './styles';

import Title from '../../../../components/common/Title';
import Icon from '../../../../components/common/Icon';
import Dropdown from '../../../../components/common/Dropdown';
import ChartTooltip from '../../../../components/common/ChartTooltip';
import Table from './Table';

const DATA = Array.from({ length: 50 }, (_, i) => {
  const x = (i - 25) / 8; // Center and scale x values
  return 250 * Math.exp(-(x * x) / 2); // Standard normal distribution formula
});

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const JobTypeBreakdown = ({ data }) => {
  const [selectedMetric, setSelectedMetric] = useState({ key: "Time to fill", display: "Time to fill" });

  const series = [{
    name: selectedMetric.display,
    data: DATA,
    showInLegend: false,
  }]

  const chartOptions = {
    chart: {
      type: 'column',
      height: 280,
      backgroundColor: 'transparent',
    },
    title: {
      text: null,
    },
    xAxis: {
      categories: DATA.map((_, index) => index.toString()),
    },
    yAxis: {
      title: {
        text: `${selectedMetric.display} (%)`,
      },
      gridLineWidth: 0.5,
      gridLineColor: '#E0E0E0',
      gridLineDashStyle: 'ShortDash',
      // max: 100,
      // tickInterval: 20,
    },
    plotOptions: {
      column: {
        borderRadius: 5,
        pointWidth: 16,
        color: '#6E78D9',
      },
    },
    series,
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
      },
    },
    credits: {
      enabled: false,
    },
  };

  return (
    <JobTypeBreakdownContainer>
      <Header>
        <Title text="Job type breakdown" />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "Time to fill", display: "Time to fill" },
            { key: "Fill probability", display: "Fill probability" },
            { key: "Risk score", display: "Risk score" }
          ]}
          selected={selectedMetric}
          onChange={(option) => setSelectedMetric(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
      </Header>
      <Body>
        <Table />
        <ChartContainer>
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        </ChartContainer>
      </Body>


    </JobTypeBreakdownContainer>
  );
};

export default JobTypeBreakdown;