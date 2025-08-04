import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../components/common/ChartTooltip";

import { RISK_LABEL_MAP } from "../../../../pages/PredictiveAnalytics/constants";
import { WidgetLabelText } from "../../../../pages/PredictiveAnalytics/styles";

const COLORS = [
  {
    linearGradient: {
      x1: 0,
      x2: 0,
      y1: 1,
      y2: 0
    },
    stops: [
      [0, '#FA5959'],
      [1, '#FC8372']
    ]
  },
  {

    linearGradient: {
      x1: 0,
      x2: 0,
      y1: 0,
      y2: 1
    },
    stops: [
      [0, '#FC8372'],
      [1, '#FEAE8A']
    ]
  },
  {
    linearGradient: {
      x1: 0,
      x2: 0,
      y1: 1,
      y2: 0
    },
    stops: [
      [0, '#FEAE8A'],
      [1, '#D5C592']
    ]
  },
  {
    linearGradient: {
      x1: 0,
      x2: 0,
      y1: 1,
      y2: 0
    },
    stops: [
      [0, '#D5C592'],
      [1, '#9DC98D']
    ]
  },
  {
    linearGradient: {
      x1: 0,
      x2: 0,
      y1: 1,
      y2: 0
    },
    stops: [
      [0, '#9DC98D'],
      [1, '#85CB8B']
    ]
  }
]

const RISK_ORDER = [
  "VERY_HIGH_RISK",
  "HIGH_RISK",
  "MEDIUM_RISK",
  "LOW_RISK",
  "VERY_LOW_RISK"
]

const getCategories = ({ data, config, dimension, type }) => {
  if (type === "job") {
    return [...new Set(data.map((item) => item[dimension.column]))].filter(Boolean).slice(0, 50);
  } else {
    return [...new Set(data.map((item) => item[config?.titleKey]))].filter(Boolean).slice(0, 50);
  }
}

const getGroupedData = ({ data, config, dimension, type, categories }) => {
  if (type === "job") {
    const grouped = categories.reduce((acc, category) => {
      const categoryEntries = data.filter((item) => (item[dimension.column] === category));
      return {
        ...acc,
        [category]: categoryEntries
      }
    }, {})
    return grouped;
  } else {
    const grouped = categories.reduce((acc, category) => {
      const categoryEntries = data.filter((item) => (item[config?.titleKey] === category));
      return {
        ...acc,
        [category]: categoryEntries
      }
    }, {})
    return grouped;
  }
}

const getSeries = ({ data, config, dimension, metric, type, categories, grouped }) => {
  if (type === "job") {
    const series = [...metric?.order].map((label, index) => ({
      name: RISK_LABEL_MAP[label]?.label || label,
      data: categories.map((category) => {
        const categoryEntries = grouped[category];
        const metricEntry = categoryEntries.find((item) => item[config.labelKey] === label)?.[config.countKey] || 0;
        const total = categoryEntries.reduce((acc, item) => acc + item[config.countKey], 0);
        return metricEntry > 0 ? (metricEntry / total) * 100 : 0
      }),
      color: [...COLORS].reverse()[index],
    }));
    return series;
  }
  const series = [...metric?.order].map((label, index) => ({
    name: RISK_LABEL_MAP[label]?.label || label,
    data: categories.map((category) => {
      const categoryEntries = grouped[category];
      const metricEntry = categoryEntries.find((item) => item[config.labelKey] === label)?.[dimension?.column] || 0;
      const total = categoryEntries.reduce((acc, item) => acc + item[dimension?.column], 0);
      return metricEntry > 0 ? (metricEntry / total) * 100 : 0
    }),
    color: [...COLORS].reverse()[index],
  }));
  return series;
}

export const constructChart = ({
  data,
  config,
  dimension,
  metric,
  type,
  onFilterChange
}) => {
  if (!data?.length || !config || !dimension || !metric) return null;
  const categories = getCategories({ data, config, dimension, type });
  const grouped = getGroupedData({ data, config, dimension, type, categories });
  const series = getSeries({ data, config, dimension, metric, type, categories, grouped });

  const chartOptions = {
    chart: {
      type: 'bar',
      height: 300,
      scrollablePlotArea: {
        minHeight: series?.[0]?.data?.length > 10 ? series?.[0]?.data?.length * 30 : 350,
        opacity: 1
      }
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
        const category = this.x
        const categoryEntries = grouped[category];
        const label = Object.entries(RISK_LABEL_MAP).find(([key, value]) => value.label === this.series.name)?.[0] || this.series.name
        const metricValue = (() => {
          if (type === "job") {
            return categoryEntries.find((item) => item[config.labelKey] === label)?.[config.countKey] || 0;
          } else {
            return categoryEntries.find((item) => item[config.labelKey] === label)?.[dimension?.column] || 0;
          }
        })()
        const value = `${metricValue} (${Math.ceil(this.y)}%)`

        return renderToStaticMarkup(
          <ChartTooltip
            title={this.x}
            label={this.series.name}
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
      labels: {
        useHTML: true,
        formatter: function () {
          return renderToStaticMarkup(
            <WidgetLabelText>
              {this.value.toLocaleLowerCase()}
            </WidgetLabelText>
          )
        }
      }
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
          return renderToStaticMarkup(
            <WidgetLabelText>
              {this.value}
            </WidgetLabelText>
          )
        }
      }
    },
    legend: {
      enabled: false
    },
    plotOptions: {
      series: {
        stacking: "normal",
        cursor: "pointer"
      },
      bar: {
        borderRadius: '6px',
        pointWidth: 30,
        pointPadding: 0,
        states: {
          inactive: {
            enabled: false
          }
        },
        events: {
          click: (e) => {
            onFilterChange({
              [dimension?.filterKey || config?.filterKey]: e.point.category,
              [metric.filterKey]: e.point.series.name
            })
          }
        }
      }
    },
    series
  }

  return chartOptions
}
