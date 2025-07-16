import React, { useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { renderToStaticMarkup } from "react-dom/server";

import {
  RegionalPerformanceAnalysisContainer,
  Header,
  Body,
  MetricsContainer,
  MetricLabel,
  MetricValue,
  ChangeIndicator,
  ChartContainer,
  Metrics,
  Dropdowns,
} from './styles';

import Title from '../../../../components/common/Title';
import Icon from '../../../../components/common/Icon';
import Dropdown from '../../../../components/common/Dropdown';
import ChartTooltip from '../../../../components/common/ChartTooltip';

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const DATA = [
  { region: "All regions", "Time to fill": 20 },
  { region: "East", "Time to fill": 21.5 },
  { region: "West", "Time to fill": 32.5 },
  { region: "PDS US", "Time to fill": 25.5 },
  { region: "Puerto Rico", "Time to fill": 26.5 },
  { region: "Centralised delivery", "Time to fill": 22.5 },
  { region: "Adecco search", "Time to fill": 28.5 },
  { region: "MSP Partnership", "Time to fill": 25.5 },
]

const RegionalPerformanceAnalysis = ({ data }) => {
  const [selectedMetric, setSelectedMetric] = useState({ key: "Time to fill", display: "Time to fill" });
  const [selectedRegion, setSelectedRegion] = useState({ key: "All regions", display: "All regions" });
  const [selectedCostCenters, setSelectedCostCenters] = useState({ key: "Cost centers", display: "Cost centers" });
  const [selectedBranch, setSelectedBranch] = useState({ key: "Branch", display: "Branch" });

  const series = [{
    name: selectedMetric.display,
    data: DATA.map(item => item[selectedMetric.key]),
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
      categories: DATA.map(item => item.region),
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

  return (
    <RegionalPerformanceAnalysisContainer>
      <Header>
        <Title text="Regional performance analysis" />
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
        {/* <Dropdown
          idKey="display"
          valueKey="display"
          options={[
            { key: "Sourced-to-screen conversion", display: "Sourced-to-screen conversion" },
            { key: "Sourced-to-interview conversion", display: "Sourced-to-interview conversion" },
            { key: "Sourced-to-offer conversion", display: "Sourced-to-offer conversion" }
          ]}
          selected={selectedMetric}
          onChange={(option) => setSelectedMetric(option)}
          customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
        /> */}
      </Header>

      <Body>
        <MetricsContainer>
          <Metrics>
            <MetricLabel>Avg time to fill for all regions</MetricLabel>
            <MetricValue>23.5 days</MetricValue>
            {/* <ChangeIndicator>
            <Icon name="greenDown" />
            <span>{data.summary.change}</span>
          </ChangeIndicator> */}
          </Metrics>
          <Dropdowns>
            <Dropdown
              idKey="display"
              valueKey="display"
              options={[
                { key: "All regions", display: "All regions" },
                { key: "East", display: "East" },
                { key: "West", display: "West" },
                { key: "PDS US", display: "PDS US" },
                { key: "Puerto Rico", display: "Puerto Rico" },
              ]}
              selected={selectedRegion}
              onChange={(option) => setSelectedRegion(option)}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
            />
            <Dropdown
              idKey="display"
              valueKey="display"
              options={[
                { key: "Cost centers", display: "Cost centers" },
                { key: "Cost center 1", display: "Cost center 1" },
                { key: "Cost center 2", display: "Cost center 2" },
              ]}
              selected={selectedCostCenters}
              onChange={(option) => setSelectedCostCenters(option)}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
            />
            <Dropdown
              idKey="display"
              valueKey="display"
              options={[
                { key: "Branch", display: "Branch" },
                { key: "Branch 1", display: "Branch 1" },
                { key: "Branch 2", display: "Branch 2" },
              ]}
              selected={selectedBranch}
              onChange={(option) => setSelectedBranch(option)}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
            />
          </Dropdowns>
        </MetricsContainer>
        <ChartContainer>
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        </ChartContainer>

      </Body>

    </RegionalPerformanceAnalysisContainer>
  );
};

export default RegionalPerformanceAnalysis;