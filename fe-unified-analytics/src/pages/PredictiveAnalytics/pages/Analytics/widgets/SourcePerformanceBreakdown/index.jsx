import React, { useState, useMemo } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { renderToStaticMarkup } from "react-dom/server";

import {
  SourcePerformanceBreakdownContainer,
  Header,
  MetricsContainer,
  MetricHeader,
  MetricLabel,
  MetricValue,
  ChangeIndicator,
  ChartContainer,
} from './styles';

import Title from '../../../../../../components/common/Title';
import Icon from '../../../../../../components/common/Icon';
import Dropdown from '../../../../../../components/common/Dropdown';
import ChartTooltip from '../../../../../../components/common/ChartTooltip';

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const SourcePerformanceBreakdown = ({ data }) => {
  const [selectedSource, setSelectedSource] = useState({ key: "All sources", display: "All sources" })
  const [selectedMetric, setSelectedMetric] = useState({ key: "NEXT_HIRE_TIME_TO_FILL_PREDICTED", display: "Time to fill", type: "average", suffix: "days" })

  const filteredData = useMemo(() => {
    if (selectedSource.key === "All sources") {
      const sponsored = data.filter(item => item.SOURCE_TYPE === "Joveo")
      const nonSponsored = data.filter(item => item.SOURCE_TYPE === "Non Joveo")

      const all = {
        "Sponsored": {
          [selectedMetric.key]: selectedMetric.type === "average"
            ? sponsored.reduce((acc, item) => acc + parseFloat(item[selectedMetric.key]), 0) / sponsored.length
            : sponsored.reduce((acc, item) => acc + (parseFloat(item[selectedMetric.key]) * 100), 0) / sponsored.length,
        },
        "Non sponsored": {
          [selectedMetric.key]: selectedMetric.type === "average"
            ? nonSponsored.reduce((acc, item) => acc + parseFloat(item[selectedMetric.key]), 0) / nonSponsored.length
            : nonSponsored.reduce((acc, item) => acc + (parseFloat(item[selectedMetric.key]) * 100), 0) / nonSponsored.length,
        }
      }
      return all
    } else if (selectedSource.key === "Sponsored") {
      const sourceTypeRows = data.filter(item => item.SOURCE_TYPE === "Joveo")
      const categories = [...new Set(sourceTypeRows.map(item => item.SOURCE))]
      return categories.reduce((acc, category) => ({
        ...acc,
        [category]: {
          [selectedMetric.key]: selectedMetric.type === "average"
            ? sourceTypeRows.filter(item => item.SOURCE === category).reduce((acc, item) => acc + parseFloat(item[selectedMetric.key]), 0) / sourceTypeRows.filter(item => item.SOURCE === category).length
            : sourceTypeRows.filter(item => item.SOURCE === category).reduce((acc, item) => acc + (parseFloat(item[selectedMetric.key]) * 100), 0) / sourceTypeRows.filter(item => item.SOURCE === category).length,
        }
      }), {})
    }
    const nonSponsoredRows = data.filter(item => item.SOURCE_TYPE === "Non Joveo")
    const categories = [...new Set(nonSponsoredRows.map(item => item.SOURCE))]
    return categories.reduce((acc, category) => ({
      ...acc,
      [category]: {
        [selectedMetric.key]: selectedMetric.type === "average"
          ? nonSponsoredRows.filter(item => item.SOURCE === category).reduce((acc, item) => acc + parseFloat(item[selectedMetric.key]), 0) / nonSponsoredRows.filter(item => item.SOURCE === category).length
          : nonSponsoredRows.filter(item => item.SOURCE === category).reduce((acc, item) => acc + (parseFloat(item[selectedMetric.key]) * 100), 0) / nonSponsoredRows.filter(item => item.SOURCE === category).length,
      }
    }), {})

  }, [data, selectedSource, selectedMetric])

  const categories = useMemo(() => {
    return Object.keys(filteredData)
  }, [filteredData])

  const series = useMemo(() => {
    return [{
      name: selectedMetric.display,
      data: Object.values(filteredData).map(item => item[selectedMetric.key]),
      showInLegend: false,
    }]
  }, [filteredData, selectedMetric, selectedSource])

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
        text: `${selectedMetric.display}`,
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
            value={this.y.toFixed(2)}
          />
        );
      },
    },
    credits: {
      enabled: false,
    },
  };

  const metricValue = useMemo(() => {
    return Object.values(filteredData).reduce((acc, item) => acc + item[selectedMetric.key], 0) / Object.values(filteredData).length
  }, [filteredData, selectedSource, selectedMetric])

  return (
    <SourcePerformanceBreakdownContainer>
      <Header>
        <Title text="Source performance breakdown" />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "All sources", display: "All sources" },
            { key: "Sponsored", display: "Sponsored" },
            { key: "Non sponsored", display: "Non sponsored" }
          ]}
          selected={selectedSource}
          onChange={(option) => setSelectedSource(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
        <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "NEXT_HIRE_TIME_TO_FILL_PREDICTED", display: "Time to fill", type: "average", suffix: "days" },
            { key: "NEXT_HIRE_FILLED_IN_30_DAYS_PREDICTED", display: "Fill probability", type: "percentage", suffix: "%" },
            { key: "DIFFICULTY_SCORE", display: "Risk score", type: "percentage", suffix: "%" }
          ]}
          selected={selectedMetric}
          onChange={(option) => setSelectedMetric(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        />
      </Header>

      <MetricsContainer>
        <MetricHeader>
          <MetricLabel>Avg {selectedMetric?.display} for {selectedSource?.display}</MetricLabel>
          <MetricValue>{selectedMetric?.suffix === "days" ? Math.ceil(metricValue) : metricValue?.toFixed(2)} {selectedMetric?.suffix}</MetricValue>
          <ChangeIndicator>
            <Icon name="greenDown" />
            <span>2 days from last month</span>
          </ChangeIndicator>
        </MetricHeader>

        <ChartContainer>
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        </ChartContainer>

      </MetricsContainer>

    </SourcePerformanceBreakdownContainer>
  );
};

export default SourcePerformanceBreakdown;