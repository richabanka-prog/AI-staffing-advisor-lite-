import { renderToStaticMarkup } from 'react-dom/server';

import ChartTooltip from '../../../../components/common/ChartTooltip';

import { formatPredictiveMetrics } from '../../../../utils/predictiveAnalyticsFormatters';

export const LEGENDS = [
  { label: "Very high risk", color: "#FB5C5B", key: "VERY_HIGH_RISK" },
  { label: "High risk", color: "#FC8170", key: "HIGH_RISK" },
  { label: "Medium risk", color: "#FFBF94", key: "MEDIUM_RISK" },
  { label: "Low risk", color: "#A6F0AC", key: "LOW_RISK" },
  { label: "Very low risk", color: "#85CB8B", key: "VERY_LOW_RISK" },
]

export const PLOT_LEGENDS = [
  { label: "Average time to fill", color: "#7681E8" },
  { label: "Average fill probability", color: "#82B2F9" },
]

export const constructChart = ({ data, config }) => {
  if (!data?.length || !config) return null
  const categories = [...new Set(data.map(item => item[config.labelKey]))]


  const series = LEGENDS.map((legend) => {
    const name = legend.label
    const seriesData = categories.map(category => {
      const entry = data.find(item => item[config.labelKey] === category)
      const avgTimeToFill = entry[config.timeToFillKey]
      const fillProbability = entry[config.fillProbabilityKey]
      const avgRiskScore = entry[config.riskScoreKey]
      const label = (() => {
        if (avgRiskScore > 0.8) {
          return "Very high risk"
        } else if (avgRiskScore > 0.6) {
          return "High risk"
        } else if (avgRiskScore > 0.4) {
          return "Medium risk"
        } else if (avgRiskScore > 0.2) {
          return "Low risk"
        } else {
          return "Very low risk"
        }
      })()
      const color = LEGENDS.find(l => l.label === label).color
      return { x: avgTimeToFill, y: fillProbability, name: category, color, marker: { radius: 6, opacity: 0.5 } }
    })
    return { name, data: seriesData, marker: { symbol: 'circle' } }
  })

  const chartOptions = {
    chart: {
      type: 'scatter',
      height: 350,
    },
    title: {
      text: ''
    },
    xAxis: {
      title: {
        text: "Time to fill (days)"
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      plotLines: [
        {
          color: "#7681E8",
          dashStyle: "ShortDash",
          value: data?.[0]?.[config.entityAvgTimeToFillKey],
          width: 2,
        },
      ]
    },
    yAxis: {
      title: {
        text: "Fill probability (%)"
      },
      labels: {
        formatter: function () {
          return formatPredictiveMetrics({ value: this.value, column: "Fill probability" }).replace("%", "")
        },
      },
      plotLines: [
        {
          color: "#82B2F9",
          dashStyle: "ShortDash",
          value: data?.[0]?.[config.entityFillProbabilityKey],
          width: 2,
        },
      ]
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      shared: true,
      formatter: function () {
        const entry = data.find(item => item[config.labelKey] === this.key)
        const title = this.key
        const multiSeriesList = [
          { label: "Time to fill", value: formatPredictiveMetrics({ value: entry[config.timeToFillKey], column: "Time to fill" }) },
          { label: "Fill probability", value: formatPredictiveMetrics({ value: entry[config.fillProbabilityKey], column: "Fill probability" }) },
          { label: "Risk score", value: formatPredictiveMetrics({ value: entry[config.riskScoreKey], column: "Risk score" }) },
        ]
        return renderToStaticMarkup(
          <ChartTooltip
            title={title}
            multiSeriesList={multiSeriesList}
          />
        );
      },
    },
    plotOptions: {
      scatter: {
        opacity: 0.2,
        marker: {
          // radius: 2.5,
          symbol: 'circle',
          states: {
            hover: {
              enabled: true,
              lineColor: 'rgb(100,100,100)'
            }
          }
        },
        states: {
          inactive: {
            enabled: false,
          }
        },
        jitter: {
          x: 0.005
        }
      }
    },
    series,
    legend: {
      enabled: false
    },
    credits: {
      enabled: false
    },
  }

  return chartOptions
}