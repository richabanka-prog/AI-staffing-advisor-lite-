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

const SourcingQuality = ({ data }) => {
  const [selectedMetric, setSelectedMetric] = useState({ key: "engagement_score", display: "Engagement score" });

  const series = [{
    name: selectedMetric.display,
    data: data.data.map(item => item[selectedMetric.key]),
    showInLegend: false,
  }]

  const chartOptions = {
    chart: {
      type: 'column',
      height: 250,
      backgroundColor: 'transparent',
    },
    title: {
      text: null,
    },
    xAxis: {
      categories: data.data.map(item => item.department),
    },
    yAxis: {
      title: {
        text: selectedMetric.display,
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
    <Container>
      <Header>
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "engagement_score", display: "Engagement score" },
            { key: "email_sms_sent", display: "Email/SMS sent" },
            { key: "open_rate", display: "Open rate" },
            { key: "response_rate", display: "Response rate" },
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