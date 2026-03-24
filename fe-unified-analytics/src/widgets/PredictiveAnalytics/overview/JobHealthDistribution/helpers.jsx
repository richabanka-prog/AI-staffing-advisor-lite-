import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../components/common/ChartTooltip";

import { RISK_LABEL_MAP } from "../../../../pages/PredictiveAnalytics/constants";
import { WidgetLabelText } from "../../../../pages/PredictiveAnalytics/styles";

const COLORS = [
  {
    linearGradient: {
      x1: 0,
      x2: 0,
      y1: 0,
      y2: 1,
    },
    stops: [
      [0, "#FC8372"],
      [1, "#FA5959"],
    ],
  },
  {
    linearGradient: {
      x1: 0,
      x2: 0,
      y1: 0,
      y2: 1,
    },
    stops: [
      [0, "#FEAE8A"],
      [1, "#FC8372"],
    ],
  },
  {
    linearGradient: {
      x1: 0,
      x2: 0,
      y1: 0,
      y2: 1,
    },
    stops: [
      [0, "#D5C592"],
      [1, "#FEAE8A"],
    ],
  },
  {
    linearGradient: {
      x1: 0,
      x2: 0,
      y1: 0,
      y2: 1,
    },
    stops: [
      [1, "#9DC98D"],
      [0, "#D5C592"],
    ],
  },
  {
    linearGradient: {
      x1: 0,
      x2: 0,
      y1: 0,
      y2: 1,
    },
    stops: [
      [1, "#85CB8B"],
      [0, "#9DC98D"],
    ],
  },
];

// const COLORS = [
//   "#D6D9F8",
//   "#C8CDF6",
//   "#ADB4F1",
//   "#919AEC",
//   "#7681E8",
// ]

export const constructChart = ({
  data,
  config,
  dimension,
  metric,
  search = "",
  onFilterChange,
}) => {
  if (!data?.length || !config || !dimension || !metric) return null;
  const filteredCategories = data.filter((item) =>
    item[dimension.column]?.toLowerCase().includes(search.toLowerCase())
  );
  if (!filteredCategories?.length) return null;
  const categories = [...new Set(filteredCategories.map((item) => item[dimension.column]))]
    .slice(0, 100)
    .sort((a, b) => {
      const aEntries = data.filter((item) => item[dimension.column] === a);
      const bEntries = data.filter((item) => item[dimension.column] === b);
      const aWeightedAvg =
        aEntries.reduce((acc, item) => {
          const metricValue = item[config.countKey] * item[metric?.column];
          return acc + metricValue;
        }, 0) / aEntries.reduce((acc, item) => acc + item[config.countKey], 0);
      const bWeightedAvg =
        bEntries.reduce((acc, item) => {
          const metricValue = item[config.countKey] * item[metric?.column];
          return acc + metricValue;
        }, 0) / bEntries.reduce((acc, item) => acc + item[config.countKey], 0);
      return bWeightedAvg - aWeightedAvg;
    });
  const grouped = categories.reduce((acc, category) => {
    const categoryEntries = data.filter((item) => item[dimension.column] === category);
    return {
      ...acc,
      [category]: categoryEntries,
    };
  }, {});
  const series = [...metric?.order].map((label, index) => ({
    name: RISK_LABEL_MAP[label]?.label || label,
    data: categories.map((category) => {
      const categoryEntries = grouped[category];
      const metricEntry =
        categoryEntries.find((item) => item[config.labelKey] === label)?.[config.countKey] || 0;
      const total = categoryEntries.reduce((acc, item) => acc + item[config.countKey], 0);
      const weightedAvg =
        categoryEntries.reduce((acc, item) => {
          const metricValue = item[config.countKey] * item[metric?.column];
          return acc + metricValue;
        }, 0) / total;
      return metricEntry > 0 ? (metricEntry / total) * 100 : 0;
    }),
    color: [...COLORS].reverse()[metric?.order?.indexOf(label)],
  }));

  const chartOptions = {
    chart: {
      type: "bar",
      height: 350,
      scrollablePlotArea: {
        minHeight: series?.[0]?.data?.length > 10 ? series?.[0]?.data?.length * 30 : 360,
        opacity: 1,
      },
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const category = this.x;
        const categoryEntries = grouped[category];
        const label =
          Object.entries(RISK_LABEL_MAP).find(
            ([key, value]) => value.label === this.series.name
          )?.[0] || this.series.name;
        const metricValue =
          categoryEntries.find((item) => item[config.labelKey] === label)?.[config.countKey] || 0;
        const value = `${metricValue} (${Math.ceil(this.y)}%)`;

        return renderToStaticMarkup(
          <ChartTooltip
            title={
              this.x.toLocaleLowerCase().charAt(0).toUpperCase() +
              this.x.toLocaleLowerCase().slice(1)
            }
            label={
              this.series.name.toLocaleLowerCase().charAt(0).toUpperCase() +
              this.series.name.toLocaleLowerCase().slice(1)
            }
            value={value}
          />
        );
      },
    },
    xAxis: {
      title: {
        enabled: false,
      },
      type: "category",
      categories,
      gridLineWidth: 0,
      lineWidth: 0,
      labels: {
        useHTML: true,
        formatter: function () {
          return renderToStaticMarkup(
            <WidgetLabelText
              style={{
                maxWidth: "150px",
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
                textAlign: "right",
              }}
            >
              {this.value.toLocaleLowerCase()}
            </WidgetLabelText>
          );
        },
      },
    },
    yAxis: {
      title: {
        enabled: false,
      },
      min: 0,
      max: 100,
      zIndex: 1,
      gridLineWidth: 0,
      labels: {
        useHTML: true,
        formatter: function () {
          return renderToStaticMarkup(<WidgetLabelText>{this.value}</WidgetLabelText>);
        },
      },
    },
    legend: {
      enabled: false,
    },
    plotOptions: {
      series: {
        stacking: "normal",
        cursor: "pointer",
      },
      bar: {
        borderRadius: "6px",
        pointWidth: 30,
        pointPadding: 0,
        states: {
          inactive: {
            enabled: false,
          },
        },
        events: {
          click: (e) => {
            const metricFilter =
              Object.entries(RISK_LABEL_MAP).find(
                ([key, value]) => value.label === e.point.series.name
              )?.[0] || e.point.series.name;
            onFilterChange({
              [dimension?.filterKey || config?.filterKey]: e.point.category,
              [metric.filterKey]: metricFilter,
            });
          },
        },
      },
    },
    series,
  };

  return chartOptions;
};
