import React, { useState, useMemo, useEffect } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { renderToStaticMarkup } from "react-dom/server";

import {
  JobTypeBreakdownContainer,
  Header,
  Body,
  ChartContainer,
} from './styles';

import Title from '../../../../../../components/common/Title';
import Icon from '../../../../../../components/common/Icon';
import Dropdown from '../../../../../../components/common/Dropdown';
import ChartTooltip from '../../../../../../components/common/ChartTooltip';
import Table from './Table';

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const JobTypeBreakdown = ({ data }) => {
  const [selectedDimension, setSelectedDimension] = useState({ key: "ORDER_TYPE", display: "Job type", type: "average", column: "Avg time to fill (days)", suffix: "days" });
  const [selectedMetric, setSelectedMetric] = useState({ key: "NEXT_HIRE_TIME_TO_FILL_PREDICTED", display: "Time to fill", type: "average", column: "Avg time to fill (days)", suffix: "days", labelKey: "NEXT_HIRE_TIME_TO_FILL_LABEL" });
  const [selectedRow, setSelectedRow] = useState(null);

  const categories = useMemo(() => {
    return [...new Set(data.map(item => item[selectedMetric.labelKey]))].filter(Boolean)
  }, [data, selectedMetric, selectedDimension])

  const series = useMemo(() => {
    const filteredData = data.filter(item => item[selectedDimension.key] === selectedRow)
    return [{
      name: selectedMetric.display,
      data: categories.map(category => filteredData.filter(item => item[selectedMetric.labelKey] === category).length)
    }]
  }, [categories, data, selectedMetric, selectedDimension, selectedRow])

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
      categories,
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
        color: '#6E78D9',
      },
    },
    series,
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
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
    legend: {
      enabled: false,
    },
  };

  useEffect(() => {
    const dimensions = [...new Set(data.map(item => item[selectedDimension.key]))]
    setSelectedRow(dimensions[0])
  }, [selectedDimension.key, selectedMetric.key]);

  return (
    <JobTypeBreakdownContainer>
      <Header>
        <Title text="Breakdown by" />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "ORDER_TYPE", display: "Job type", type: "average", column: "Avg time to fill (days)", suffix: "days" },
            { key: "ORDER_CATEGORY", display: "Job category", type: "average", column: "Avg time to fill (days)", suffix: "days" }
          ]}
          selected={selectedDimension}
          onChange={(option) => setSelectedDimension(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "NEXT_HIRE_TIME_TO_FILL_PREDICTED", display: "Time to fill", type: "average", column: "Avg time to fill (days)", suffix: "days", labelKey: "NEXT_HIRE_TIME_TO_FILL_LABEL" },
            { key: "NEXT_HIRE_FILLED_IN_30_DAYS_PREDICTED", display: "Fill probability", type: "percentage", column: "Fill probability (%)", suffix: "%", labelKey: "NEXT_HIRE_FILLED_IN_30_DAYS_LABEL" },
            { key: "DIFFICULTY_SCORE", display: "Risk score", type: "percentage", column: "Risk score (%)", suffix: "%", labelKey: "RISK_GROUP_LABEL" }
          ]}
          selected={selectedMetric}
          onChange={(option) => setSelectedMetric(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
      </Header>
      <Body>
        <Table
          data={data}
          metric={selectedMetric}
          dimension={selectedDimension}
          selectedRow={selectedRow}
          onRowSelect={setSelectedRow}
        />
        <ChartContainer>
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        </ChartContainer>
      </Body>


    </JobTypeBreakdownContainer>
  );
};

export default JobTypeBreakdown;