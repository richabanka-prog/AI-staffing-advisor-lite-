import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../../../components/common/ChartTooltip";
import { WidgetLabelText } from "../../../../styles";

const LEGENDS = [
  { label: "High priority", color: "#EF9A9A", key: "high" },
  { label: "Medium priority", color: "#FFC296", key: "medium" },
  { label: "Low priority", color: "#C5E08C", key: "low" },
]

export const getClientChart = (data, config, onFilterChange) => {
  const categories = [...new Set(data
    .filter(insight => insight.Category === "client")
    .map(insight => insight.Entity))];

  const sortedCategories = [...categories]
    .sort((a, b) => data.filter(insight => insight.Entity === b).length - data.filter(insight => insight.Entity === a).length)

  const chart = {
    chart: {
      type: 'bar',
      height: 300,
      scrollablePlotArea: {
        minHeight: sortedCategories?.length * 30,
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
      min: 0,
      zIndex: 1,
      gridLineWidth: 0,
      allowDecimals: false
    },
    xAxis: {
      title: {
        enabled: false,
      },
      type: "category",
      categories: sortedCategories,
      gridLineWidth: 0,
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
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
    legend: {
      enabled: false
    },
    plotOptions: {
      series: {
        stacking: "normal",
      },
      bar: {
        borderRadius: '6px',
        pointWidth: 20,
        cursor: "pointer",
        states: {
          inactive: {
            enabled: false
          }
        },
        events: {
          click: (e) => {
            console.log({ e: e.point })
            onFilterChange({
              [config.clientFilterKey]: e.point.category
            })
          }
        }
      }
    },
    series: LEGENDS.reverse().map(legend => ({
      name: legend.label,
      data: sortedCategories.map(category => data.filter(insight => insight.Entity === category && insight.Priority === legend.key).length),
      color: legend.color,
    }))
  }

  return chart;
}
export const getCostCenterChart = (data, config, onFilterChange) => {
  const categories = [...new Set(data
    .filter(insight => insight.Category === "cost_center")
    .map(insight => insight.Entity))];


  const sortedCategories = [...categories]
    .sort((a, b) => data.filter(insight => insight.Entity === b).length - data.filter(insight => insight.Entity === a).length)

  const chart = {
    chart: {
      type: 'bar',
      height: 300,
      scrollablePlotArea: {
        minHeight: sortedCategories?.length * 30,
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
      min: 0,
      lineWidth: 0,
      gridLineWidth: 0,
      allowDecimals: false
    },
    xAxis: {
      title: {
        enabled: false,
      },
      type: "category",
      categories: sortedCategories,
      gridLineWidth: 0,
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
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
    legend: {
      enabled: false
    },
    plotOptions: {
      series: {
        stacking: "normal",
      },
      bar: {
        borderRadius: '6px',
        pointWidth: 20,
        cursor: "pointer",
        states: {
          inactive: {
            enabled: false
          }
        },
        events: {
          click: (e) => {
            console.log({ e: e.point })
            onFilterChange({
              [config.costCenterFilterKey]: e.point.category
            })
          }
        }
      }
    },
    series: LEGENDS.map(legend => ({
      name: legend.label,
      data: sortedCategories.map(category => data.filter(insight => insight.Entity === category && insight.Priority === legend.key).length),
      color: legend.color,
    }))
  }
  return chart;
}