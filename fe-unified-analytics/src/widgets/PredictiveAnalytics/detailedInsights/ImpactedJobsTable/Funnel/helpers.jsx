import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../../utils/helpers";

const COLORS = [
  "#525DC2",
  "#7681E8",
  "#649EF5",
  "#82B2F9",
  "#59CEE0",
  "#7CE0F0",
  "#85CB8B",
  "#C5E08C",
];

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
];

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
];

const GREY_COLOR = "#D3D3D3";

const getSeriesData = (data, source, showBackfill) => {
  if (!data || !source) return null;

  let allStages = [];
  let order = [];

  try {
    allStages = JSON.parse(data?.["Funnel Stages"]);
    order = JSON.parse(data?.["Funnel Stages Order"]);
  } catch (error) {
    console.error("Error when parsing funnel stages", error);
    return null;
  }

  const stagesKeys = Object.keys(order)
    .sort((a, b) => order[a] - order[b])
    .filter((key) => !key?.startsWith("Withdrawn"));
  const funnelStages = stagesKeys.reduce((acc, key) => {
    const total = parseFloat(allStages?.[key] || 0);
    const original = parseFloat(allStages?.[`Original ${key}`] || 0);
    const backfill = total - original;
    acc[key] = {
      total,
      original,
      backfill,
    };
    return acc;
  }, {});

  const backfillEntries = Object.keys(funnelStages).map((key) => ({
    y: funnelStages[key].total,
    name: key,
    color: GREY_COLOR,
    isBackfill: true,
  }));

  const originalEntries = Object.keys(funnelStages).map((key, index) => ({
    y: funnelStages[key].original,
    name: key,
    color: COLORS[index % COLORS.length],
    isBackfill: false,
  }));

  // const stages = source !== "Sponsored" ? FUNNEL_STAGES.slice(2) : FUNNEL_STAGES
  // const backfillStages = source !== "Sponsored" ? BACKFILL_FUNNEL_STAGES.slice(2) : BACKFILL_FUNNEL_STAGES;

  // const backfillEntries = backfillStages.map((stage, index) => ({
  //   y: data?.[stage.key] || 0,
  //   name: stage.label,
  //   color: GREY_COLOR,
  //   isBackfill: true
  // }));

  // const mainEntries = stages.map((stage, index) => ({
  //   y: data?.[stage.key] || 0,
  //   name: stage.label,
  //   color: COLORS[index % COLORS.length],
  //   isBackfill: false
  // }));

  let seriesData = [
    {
      name: "Original",
      data: originalEntries,
      type: "areaspline",
      zoneAxis: "x",
      zones: stagesKeys.map((_, index) => ({
        value: index + 1,
        color: COLORS[index % COLORS.length],
      })),
      showInLegend: false,
      marker: {
        enabled: false,
        symbol: "circle",
      },
    },
  ];

  if (showBackfill) {
    seriesData.unshift({
      name: "Backfill",
      data: backfillEntries,
      type: "areaspline",
      zoneAxis: "x",
      zones: stagesKeys.map((_, index) => ({
        value: index + 1,
        color: GREY_COLOR,
      })),
      showInLegend: false,
      marker: {
        enabled: false,
        symbol: "circle",
      },
    });
  }

  return seriesData;
};

export const constructChart = ({ data, source, showBackfill }) => {
  if (!data || !source) return null;

  const chartOptions = {
    chart: {
      height: 40,
      width: 220,
      type: "areaspline",
      backgroundColor: "transparent",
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
      shared: showBackfill,
      outside: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      style: { fontSize: "10px" },
      formatter: function () {
        if (!showBackfill) {
          const value = formatNumberThousandSeparatedWithoutCurrency(this.y === 0.02 ? 0 : this.y);
          return renderToStaticMarkup(<ChartTooltip label={this.key} value={value} />);
        }
        const [p1, p2] = this.points;
        const multiSeriesList = [
          {
            label: "Original",
            value: p2.y.toLocaleString(),
          },
          {
            label: "Backfill",
            value: (p1.y - p2.y).toLocaleString(),
          },
        ];
        return renderToStaticMarkup(
          <ChartTooltip title={this.key} multiSeriesList={multiSeriesList} />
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
