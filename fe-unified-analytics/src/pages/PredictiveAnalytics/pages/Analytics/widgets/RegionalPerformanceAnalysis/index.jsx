import React, { useState, useMemo } from 'react';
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

import Title from '../../../../../../components/common/Title';
import Icon from '../../../../../../components/common/Icon';
import Dropdown from '../../../../../../components/common/Dropdown';
import ChartTooltip from '../../../../../../components/common/ChartTooltip';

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
  const [selectedMetric, setSelectedMetric] = useState({ key: "NEXT_HIRE_TIME_TO_FILL_PREDICTED", display: "Time to fill", type: "average", suffix: "days" });
  const [selectedRegion, setSelectedRegion] = useState({ key: "All regions", display: "All regions" });
  const [selectedSubBrand, setSelectedSubBrand] = useState({ key: "All sub-brands", display: "All sub-brands" });
  const [selectedCostCenters, setSelectedCostCenters] = useState({ key: "All cost centers", display: "All cost centers" });
  const [selectedBranch, setSelectedBranch] = useState({ key: "All branches", display: "All branches" });

  const regions = useMemo(() => {
    const allRegions = { key: "All regions", display: "All regions" }
    const regions = [...new Set(data.map(item => item.REGION))]
    return [allRegions, ...regions.map(region => ({ key: region, display: region }))]
  }, [data])

  const subBrands = useMemo(() => {
    const all = { key: "All sub-brands", display: "All sub-brands" }
    if (selectedRegion.key === "All regions") return [all]
    const regionData = data.filter(item => item.REGION === selectedRegion.key)
    const subBrands = [...new Set(regionData.map(item => item.SUBBRAND))]
    return [all, ...subBrands.map(subBrand => ({ key: subBrand, display: subBrand }))]
  }, [data, selectedRegion])

  const costCenters = useMemo(() => {
    const all = { key: "All cost centers", display: "All cost centers" }
    if (selectedSubBrand.key === "All sub-brands") return [all]
    const regionData = data.filter(item => item.REGION === selectedRegion.key)
    const subBrandData = regionData.filter(item => item.SUBBRAND === selectedSubBrand.key)
    const costCenters = [...new Set(subBrandData.map(item => item.COST_CENTER))]
    return [all, ...costCenters.map(costCenter => ({ key: costCenter, display: costCenter }))]
  }, [data, selectedSubBrand, selectedRegion])

  const branches = useMemo(() => {
    const all = { key: "All branches", display: "All branches" }
    if (selectedCostCenters.key === "All cost centers") return [all]
    const regionData = data.filter(item => item.REGION === selectedRegion.key)
    const subBrandData = regionData.filter(item => item.SUBBRAND === selectedSubBrand.key)
    const costCenterData = subBrandData.filter(item => item.COST_CENTER === selectedCostCenters.key)
    const branches = [...new Set(costCenterData.map(item => item.BRANCH_NAME))]
    return [all, ...branches.map(branch => ({ key: branch, display: branch }))]
  }, [data, selectedCostCenters, selectedSubBrand, selectedRegion])

  const filteredData = useMemo(() => {
    let filtered = data
    if (selectedRegion.key === "All regions") {
      const categories = [...new Set(filtered.map(item => item.REGION))]
      return categories.reduce((acc, category) => ({
        ...acc,
        [category]: {
          [selectedMetric.key]: selectedMetric.type === "average"
            ? filtered.filter(item => item.REGION === category).reduce((acc, item) => acc + parseFloat(item[selectedMetric.key]), 0) / filtered.filter(item => item.REGION === category).length
            : filtered.filter(item => item.REGION === category).reduce((acc, item) => acc + (parseFloat(item[selectedMetric.key]) * 100), 0) / filtered.filter(item => item.REGION === category).length,
        }
      }), {})
    }
    filtered = filtered.filter(item => item.REGION === selectedRegion.key)
    if (selectedSubBrand.key === "All sub-brands") {
      const categories = [...new Set(filtered.map(item => item.SUBBRAND))]
      return categories.reduce((acc, category) => ({
        ...acc,
        [category]: {
          [selectedMetric.key]: selectedMetric.type === "average"
            ? filtered.filter(item => item.SUBBRAND === category).reduce((acc, item) => acc + parseFloat(item[selectedMetric.key]), 0) / filtered.filter(item => item.SUBBRAND === category).length
            : filtered.filter(item => item.SUBBRAND === category).reduce((acc, item) => acc + (parseFloat(item[selectedMetric.key]) * 100), 0) / filtered.filter(item => item.SUBBRAND === category).length,
        }
      }), {})
    }
    filtered = filtered.filter(item => item.SUBBRAND === selectedSubBrand.key)
    if (selectedCostCenters.key === "All cost centers") {
      const categories = [...new Set(filtered.map(item => item.COST_CENTER))]
      return categories.reduce((acc, category) => ({
        ...acc,
        [category]: {
          [selectedMetric.key]: selectedMetric.type === "average"
            ? filtered.filter(item => item.COST_CENTER === category).reduce((acc, item) => acc + parseFloat(item[selectedMetric.key]), 0) / filtered.filter(item => item.COST_CENTER === category).length
            : filtered.filter(item => item.COST_CENTER === category).reduce((acc, item) => acc + (parseFloat(item[selectedMetric.key]) * 100), 0) / filtered.filter(item => item.COST_CENTER === category).length,
        }
      }), {})
    }
    filtered = filtered.filter(item => item.COST_CENTER === selectedCostCenters.key)
    if (selectedBranch.key === "All branches") {
      const categories = [...new Set(filtered.map(item => item.BRANCH_NAME))]
      return categories.reduce((acc, category) => ({
        ...acc,
        [category]: {
          [selectedMetric.key]: selectedMetric.type === "average"
            ? filtered.filter(item => item.BRANCH_NAME === category).reduce((acc, item) => acc + parseFloat(item[selectedMetric.key]), 0) / filtered.filter(item => item.BRANCH_NAME === category).length
            : filtered.filter(item => item.BRANCH_NAME === category).reduce((acc, item) => acc + (parseFloat(item[selectedMetric.key]) * 100), 0) / filtered.filter(item => item.BRANCH_NAME === category).length,
        }
      }), {})
    }
    filtered = filtered.filter(item => item.BRANCH_NAME === selectedBranch.key)
    const categories = [...new Set(filtered.map(item => item.BRANCH_NAME))]
    return categories.reduce((acc, category) => ({
      ...acc,
      [category]: {
        [selectedMetric.key]: selectedMetric.type === "average"
          ? filtered.filter(item => item.BRANCH_NAME === category).reduce((acc, item) => acc + parseFloat(item[selectedMetric.key]), 0) / filtered.filter(item => item.BRANCH_NAME === category).length
          : filtered.filter(item => item.BRANCH_NAME === category).reduce((acc, item) => acc + (parseFloat(item[selectedMetric.key]) * 100), 0) / filtered.filter(item => item.BRANCH_NAME === category).length,
      }
    }), {})
  }, [data, selectedRegion, selectedSubBrand, selectedCostCenters, selectedBranch, selectedMetric])

  const categories = useMemo(() => {
    return Object.keys(filteredData)
  }, [filteredData, selectedRegion, selectedSubBrand, selectedCostCenters, selectedBranch])

  const series = [{
    name: selectedMetric.display,
    data: Object.values(filteredData).map(item => item[selectedMetric.key]),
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
      categories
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
  }, [filteredData, selectedMetric])

  const lastSelectedLevel = useMemo(() => {
    if (selectedBranch.key !== "All branches") return `${selectedBranch.display} branch`
    if (selectedCostCenters.key !== "All cost centers") return `${selectedCostCenters.display} cost center`
    if (selectedSubBrand.key !== "All sub-brands") return `${selectedSubBrand.display} sub-brand`
    if (selectedRegion.key !== "All regions") return `${selectedRegion.display} region`
    return "All regions"
  }, [selectedBranch, selectedCostCenters, selectedSubBrand, selectedRegion])

  return (
    <RegionalPerformanceAnalysisContainer>
      <Header>
        <Title text="Regional performance analysis" />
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

      <Body>
        <MetricsContainer>
          <Metrics>
            <MetricLabel>Avg {selectedMetric.display} for all {lastSelectedLevel}</MetricLabel>
            <MetricValue>{selectedMetric.suffix === "days" ? Math.ceil(metricValue) : metricValue?.toFixed(2)} {selectedMetric.suffix}</MetricValue>
            {/* <ChangeIndicator>
            <Icon name="greenDown" />
            <span>{data.summary.change}</span>
          </ChangeIndicator> */}
          </Metrics>
          <Dropdowns>
            <Dropdown
              idKey="display"
              valueKey="display"
              options={regions}
              selected={selectedRegion}
              onChange={(option) => setSelectedRegion(option)}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
            />
            <Dropdown
              idKey="display"
              valueKey="display"
              options={subBrands}
              disabled={selectedRegion.key === "All regions"}
              selected={selectedSubBrand}
              onChange={(option) => setSelectedSubBrand(option)}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
            />
            <Dropdown
              idKey="display"
              valueKey="display"
              options={costCenters}
              disabled={selectedSubBrand.key === "All sub-brands"}
              selected={selectedCostCenters}
              onChange={(option) => setSelectedCostCenters(option)}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
            />
            <Dropdown
              idKey="display"
              valueKey="display"
              options={branches}
              disabled={selectedCostCenters.key == "All cost centers"}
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