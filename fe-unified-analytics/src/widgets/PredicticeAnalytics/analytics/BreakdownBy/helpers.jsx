import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from '../../../../components/common/ChartTooltip';
import { WidgetLabelText } from "../../../../pages/PredictiveAnalytics/styles";

export const constructChart = ({
  data,
  config,
  dimension,
  metric,
  entity
}) => {
  if (!data?.length || !config || !dimension || !metric || !entity) return null

  const filteredData = data.filter(item => item[dimension?.column] === entity)
  const categories = [...new Set(filteredData.map(item => item[config?.labelKey]))].filter(Boolean)

  const series = [{
    name: metric.display,
    data: categories.map(category => filteredData.find(item => item[config.labelKey] === category)?.[config.jobsKey] || 0)
  }]

  const chartOptions = {
    chart: {
      type: 'column',
      height: 300,
      backgroundColor: 'transparent',
    },
    title: {
      text: null,
    },
    xAxis: {
      title: {
        text: metric?.label || metric?.display,
      },
      categories,
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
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
        text: "No of orders",
      },
      gridLineWidth: 0.5,
      gridLineColor: '#E0E0E0',
      gridLineDashStyle: 'ShortDash',
    },
    plotOptions: {
      column: {
        borderRadius: 5,
        color: '#6E78D9',
      },
    },
    series,
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.series.name}
            label={this.x}
            value={`${this.y.toString()} orders`}
          />
        );
      },
    },
    credits: {
      enabled: false,
    },
    legend: {
      enabled: false,
    },
  }
  return chartOptions
}