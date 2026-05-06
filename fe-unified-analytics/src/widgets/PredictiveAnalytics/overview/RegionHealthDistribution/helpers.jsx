import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../components/common/ChartTooltip";

import { RISK_LABEL_MAP } from "../../../../pages/PredictiveAnalytics/constants";
import { WidgetLabelText } from "../../../../pages/PredictiveAnalytics/styles";

// Indigo palette (light → dark) shared with Manager v3 Order Performance Breakdown.
const COLORS = ["#5C6BC0", "#7986CB", "#9FA8DA", "#C5CAE9", "#E8EAF6"];

const RISK_ORDER = ["VERY_HIGH_RISK", "HIGH_RISK", "MEDIUM_RISK", "LOW_RISK", "VERY_LOW_RISK"];

export const constructChart = ({ data, config, dimension, metric, onFilterChange }) => {
  if (!data?.length || !config || !dimension || !metric) return null;
  const categories = [...new Set(data.map((item) => item[config?.titleKey]))]
    .filter(Boolean)
    .slice(0, 100)
    .sort((a, b) => {
      const aEntries = data.filter((item) => item[config?.titleKey] === a);
      const bEntries = data.filter((item) => item[config?.titleKey] === b);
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
    const categoryEntries = data.filter((item) => item[config?.titleKey] === category);
    return {
      ...acc,
      [category]: categoryEntries,
    };
  }, {});
  const series = [...metric?.order].map((label, index) => ({
    name: label,
    data: categories.map((category) => {
      const categoryEntries = grouped[category];
      const metricEntry = categoryEntries
        .filter((item) => item[config.labelKey] === label)
        .reduce((acc, item) => acc + (item[config.countKey] || 0), 0);
      const total = categoryEntries.reduce((acc, item) => acc + (item[config.countKey] || 0), 0);
      return total > 0 ? (metricEntry / total) * 100 : 0;
    }),
    color: [...COLORS].reverse()[metric?.order?.indexOf(label)],
  }));

  const chartOptions = {
    chart: {
      type: "bar",
      height: 350,
      scrollablePlotArea: {
        minHeight: series?.[0]?.data?.length > 10 ? series?.[0]?.data?.length * 35 : 360,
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
          metric?.order.find(([key, value]) => value.label === this.series.name)?.[0] ||
          this.series.name;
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
            <WidgetLabelText>{this.value.toLocaleLowerCase()}</WidgetLabelText>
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
              [config?.filterKey]: e.point.category,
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
