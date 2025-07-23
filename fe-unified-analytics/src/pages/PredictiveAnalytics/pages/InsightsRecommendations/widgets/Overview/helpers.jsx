import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../../../components/common/ChartTooltip";

import insightsData from "../../../../insights_all_entities.json"

const LEGENDS = [
  { label: "High priority", color: "#EF9A9A", key: "high" },
  { label: "Medium priority", color: "#FFC296", key: "medium" },
  { label: "Low priority", color: "#C5E08C", key: "low" },
]

export const getClientChart = (data) => {
  const categories = insightsData
    .filter(insight => insight.category === "client")
    .map(insight => insight.entity);

  const top5Categories = [...categories]
    .sort((a, b) => insightsData.filter(insight => insight.entity === b).length - insightsData.filter(insight => insight.entity === a).length)
    .slice(0, 5);

  console.log({ top5Categories })

  const chart = {
    chart: {
      type: 'bar',
      height: 300,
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
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.x}
            label={this.series.name}
            value={`${this.y}`}
          />
        );
      },
    },
    yAxis: {
      title: {
        enabled: false,
      },
      zIndex: 1,
      gridLineWidth: 0,
    },
    xAxis: {
      title: {
        enabled: false,
      },
      type: "category",
      categories: top5Categories,
      gridLineWidth: 0,
    },
    yAxis: {
      min: 0,
      title: {
        text: ''
      }
    },
    legend: {
      enabled: false
    },
    plotOptions: {
      series: {
        stacking: "normal",
      },
      bar: {
        borderRadius: '6px',
        pointWidth: 30,
        states: {
          inactive: {
            enabled: false
          }
        }
      }
    },
    series: LEGENDS.map(legend => ({
      name: legend.label,
      data: top5Categories.map(category => insightsData.filter(insight => insight.entity === category && insight.priority === legend.key).length),
      color: legend.color,
    }))
  }

  return chart;
}
export const getCostCenterChart = (data) => {
  const categories = insightsData
    .filter(insight => insight.category === "cost_center")
    .map(insight => insight.entity);

  const top5Categories = [...categories]
    .sort((a, b) => insightsData.filter(insight => insight.entity === b).length - insightsData.filter(insight => insight.entity === a).length)
    .slice(0, 5);

  console.log({ top5Categories })

  const chart = {
    chart: {
      type: 'bar',
      height: 300,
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
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.x}
            label={this.series.name}
            value={`${this.y}`}
          />
        );
      },
    },
    yAxis: {
      title: {
        enabled: false,
      },
      zIndex: 1,
      gridLineWidth: 0,
    },
    xAxis: {
      title: {
        enabled: false,
      },
      type: "category",
      categories: top5Categories,
      gridLineWidth: 0,
    },
    yAxis: {
      min: 0,
      title: {
        text: ''
      }
    },
    legend: {
      enabled: false
    },
    plotOptions: {
      series: {
        stacking: "normal",
      },
      bar: {
        borderRadius: '6px',
        pointWidth: 30,
        states: {
          inactive: {
            enabled: false
          }
        }
      }
    },
    series: LEGENDS.map(legend => ({
      name: legend.label,
      data: top5Categories.map(category => insightsData.filter(insight => insight.entity === category && insight.priority === legend.key).length),
      color: legend.color,
    }))
  }
  return chart;
}