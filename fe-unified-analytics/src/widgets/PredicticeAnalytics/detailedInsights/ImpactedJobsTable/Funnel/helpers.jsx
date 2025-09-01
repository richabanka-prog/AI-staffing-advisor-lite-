import { renderToStaticMarkup } from 'react-dom/server';

import ChartTooltip from '../../../../../components/common/ChartTooltip';

import { formatNumberThousandSeparatedWithoutCurrency } from '../../../../../utils/helpers';

const COLORS = [
  "#525DC2",
  "#7681E8",
  "#649EF5",
  "#82B2F9",
  "#59CEE0",
  "#7CE0F0",
  "#85CB8B",
  "#C5E08C",
]

const FUNNEL_STAGES = [
  {
    label: "Clicks",
    key: "Clicks",
  },
  {
    label: "Applies",
    key: "Applies",
  },
  {
    label: "Sourced",
    key: "Sourced",
  },
  {
    label: "Interviews",
    key: "Interviews",
  },
  {
    label: "Submissions",
    key: "Submissions",
  },
  {
    label: "Offered",
    key: "Offered",
  },
  {
    label: "Onboardings",
    key: "Onboardings",
  },
  {
    label: "Starts",
    key: "Starts",
  },
]

const BACKFILL_FUNNEL_STAGES = [
  {
    label: "Clicks Backfill",
    key: "Clicks Backfill",
  },
  {
    label: "Applies Backfill",
    key: "Applies Backfill",
  },
  {
    label: "Sourced Backfill",
    key: "Sourced Backfill",
  },
  {
    label: "Interviews Backfill",
    key: "Interviews Backfill",
  },
  {
    label: "Submissions Backfill",
    key: "Submissions Backfill",
  },
  {
    label: "Offered Backfill",
    key: "Offered Backfill",
  },
  {
    label: "Onboardings Backfill",
    key: "Onboardings Backfill",
  },
  {
    label: "Starts Backfill",
    key: "Starts Backfill",
  },
]

const GREY_COLOR = "#D3D3D3";

const getSeriesData = (data, source, showBackfill) => {
  if (!data || !source) return null

  const stages = source !== "Sponsored" ? FUNNEL_STAGES.slice(2) : FUNNEL_STAGES
  const backfillStages = source !== "Sponsored" ? BACKFILL_FUNNEL_STAGES.slice(2) : BACKFILL_FUNNEL_STAGES;

  // Create backfill entries
  const backfillEntries = backfillStages.map((stage, index) => ({
    y: data?.[stage.key] || 0,
    name: stage.label,
    color: GREY_COLOR,
    isBackfill: true
  }));

  // Create main entries
  const mainEntries = stages.map((stage, index) => ({
    y: data?.[stage.key] || 0,
    name: stage.label,
    color: COLORS[index % COLORS.length],
    isBackfill: false
  }));

  let seriesData = [
    {
      name: 'Main Data',
      data: mainEntries,
      type: 'areaspline',
      zoneAxis: "x",
      zones: stages.map((_, index) => ({
        value: index + 1,
        color: COLORS[index % COLORS.length],
      })),
      showInLegend: false,
      marker: {
        enabled: false,
        symbol: 'circle',
      },
    },
  ];

  if (showBackfill) {
    seriesData.unshift({
      name: 'Backfill Data',
      data: backfillEntries,
      type: 'areaspline',
      zoneAxis: "x",
      zones: backfillStages.map((_, index) => ({
        value: index + 1,
        color: GREY_COLOR,
      })),
      showInLegend: false,
      marker: {
        enabled: false,
        symbol: 'circle',
      },
    });
  }

  return seriesData;
};

export const constructChart = ({ data, source, showBackfill }) => {
  if (!data || !source) return null

  const chartOptions = {
    chart: {
      height: 140,
      width: 220,
      type: "areaspline",
      spacing: [0, 0, 0, 0],
      margin: [0, 0, 0, 0],
      plotBorderWidth: 0,
    },
    title: {
      text: "",
    },
    xAxis: {
      legend: {
        enabled: false,
      },
      labels: {
        enabled: false,
      },
    },
    yAxis: {
      visible: false,
      min: 0.01,
      legend: {
        enabled: false,
      },
    },
    legend: {
      enabled: false,
    },
    tooltip: {
      useHTML: true,
      followPointer: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const value = formatNumberThousandSeparatedWithoutCurrency(this.y === 0.02 ? 0 : this.y)
        return renderToStaticMarkup(
          <ChartTooltip
            label={this.key}
            value={value}
          />
        );
      },
    },
    credits: {
      enabled: false,
    },
    plotOptions: {
      areaspline: {
        marker: {
          enabled: false,
        },
      },
    },
    series: getSeriesData(data, source, showBackfill),
  };

  return chartOptions;
};