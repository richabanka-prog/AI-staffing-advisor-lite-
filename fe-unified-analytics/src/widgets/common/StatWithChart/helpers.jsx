import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { formatPredictiveMetrics } from "../../../utils/predictiveAnalyticsFormatters"
import { formatDateForWidget, parseDateToCurrentTimezone } from "../../../utils/dateHelpers"

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#388E3C1F"],
    [1, "#388E3C80"],
  ],
};

const constructChart = (data, config) => {
  if (!data?.length || !config) return null;

  const current = data.filter(item => item[config?.prevCurrentKey] === "Current")
  if (!current?.length) return null

  return {
    "chart": {
      "type": "area",
      "height": 90,
      // width: 100
    },
    "credits": {
      "enabled": false
    },
    "title": {
      "text": ""
    },
    "yAxis": {
      min: 0,
      "title": {
        "enabled": false
      },
      "visible": false,
      "labels": {
        "enabled": false
      },
    },
    "xAxis": [
      {
        "type": "datetime",
        labels: {
          enabled: false
        },
        lineColor: "rgba(0, 0, 0, 0.12)",
        lineWidth: 1,
        tickLength: 0,
      }
    ],
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const formattedDate = formatDateForWidget(this.x);
        const label = this.series.name
        const value = formatPredictiveMetrics({ value: this.y, column: label })

        return renderToStaticMarkup(
          <ChartTooltip
            title={formattedDate}
            label={label}
            value={value}
          />
        );
      },
    },
    "legend": {
      "enabled": false
    },
    "plotOptions": {
      "area": {
        "marker": {
          "enabled": false
        }
      },
      "series": {
        "label": {
          "enabled": false
        }
      }
    },
    "series": [
      {
        "name": config?.title,
        "data": current.map(item => ({
          x: Date.parse(item[config.dateKey]),
          y: parseFloat(item[config.key])
        })),
        "color": gradient
      }
    ]
  }
};



export const parseStat = ({
  data,
  config
}) => {
  if (!data?.length || !config) return null
  if (config?.parseFromPrevCurrent) {
    const current = data.filter(item => item[config?.prevCurrentKey] === "Current")
    if (!current?.length) return null
    const value = (() => {
      if (config?.type === "number") {
        return formatPredictiveMetrics({ value: current.reduce((acc, item) => acc + parseFloat(item[config?.key]), 0), column: config?.title })
      }
      if (config?.type === "average") {
        return formatPredictiveMetrics({ value: current.reduce((acc, item) => acc + parseFloat(item[config?.key]), 0) / current.length, column: config?.title })
      }
    })()

    const chart = constructChart(data, config)
    return {
      value,
      chart
    }
  }
  const value = (() => {
    if (config?.type === "number") {
      const value = data.reduce((acc, item) => acc + parseFloat(item?.[config?.key]) || 0, 0)
      if (!value) return "N/A"
      return formatPredictiveMetrics({ value, column: config?.title })
    }
    if (config?.type === "average") {
      const value = data.reduce((acc, item) => acc + parseFloat(item?.[config?.key] || 0), 0) / data.length
      if (!value) return "N/A"
      return formatPredictiveMetrics({ value, column: config?.title })
    }
  })()

  const chart = constructChart(data, config)
  return {
    value,
    chart
  }
}