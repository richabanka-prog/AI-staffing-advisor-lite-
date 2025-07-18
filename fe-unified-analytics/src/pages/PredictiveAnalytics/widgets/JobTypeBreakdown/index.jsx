import React, { useState, useMemo } from 'react';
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

const normalise = (data, filter) => {
  const categories = [...new Set(data.map(item => item.ORDER_TYPE))]
  const firstCategory = categories[0]
  const firstCategoryData = data.filter(item => item.ORDER_TYPE === firstCategory).map(item => +parseFloat(item[filter.key]).toFixed(2))
  const sortedData = firstCategoryData.sort((a, b) => a - b)
  const frequencyMap = sortedData.reduce((acc, num) => {
    acc[num] = (acc[num] || 0) + 1;
    return acc;
  }, {});
  return frequencyMap
}

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const JobTypeBreakdown = ({ data }) => {
  const [selectedMetric, setSelectedMetric] = useState({ key: "AVG_FILL_TIME_CATEGORY", display: "Time to fill", type: "average", column: "Avg time to fill (days)", suffix: "days" });

  const distribution = useMemo(() => normalise(data, selectedMetric), [data, selectedMetric])

  const series = [{
    name: selectedMetric.display,
    data: Object.values(distribution),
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
      categories: Object.keys(distribution).map((item) => item.toString()),
    },
    yAxis: {
      title: {
        text: `${selectedMetric.display} (%)`,
      },
      gridLineWidth: 0.5,
      gridLineColor: '#E0E0E0',
      gridLineDashStyle: 'ShortDash',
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

  const categories = useMemo(() => {
    return [...new Set(data.map(item => item.ORDER_TYPE))]
  }, [data])

  return (
    <JobTypeBreakdownContainer>
      <Header>
        <Title text="Job type breakdown" />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "AVG_FILL_TIME_CATEGORY", display: "Time to fill", type: "average", column: "Avg time to fill (days)", suffix: "days" },
            { key: "NEXT_HIRE_FILLED_IN_30_DAYS_PREDICTED", display: "Fill probability", type: "percentage", column: "Fill probability (%)", suffix: "%" },
            { key: "NORMALIZED_TTF_RISK_SCORE", display: "Risk score", type: "percentage", column: "Risk score (%)", suffix: "%" }
          ]}
          selected={selectedMetric}
          onChange={(option) => setSelectedMetric(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
      </Header>
      <Body>
        <Table data={data} filter={selectedMetric} />
        <ChartContainer>
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        </ChartContainer>
      </Body>


    </JobTypeBreakdownContainer>
  );
};

export default JobTypeBreakdown;