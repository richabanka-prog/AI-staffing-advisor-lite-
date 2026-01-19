import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../components/common/ChartTooltip";
import { WidgetLabelText } from "../../../../pages/PredictiveAnalytics/styles";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../utils/helpers";

const COLORS = [
  "#525DC2",
  "#7681E8",
  "#649EF5",
  "#82B2F9",
  "#59CEE0",
  "#7CE0F0",
  "#47BAFB",
  "#85CB8B",
  "#B3D4FC",
]

const isStageValid = (stage, config, index) => {
  if ([0, 1].includes(index)) {
    return stage[config.titleKey] !== config.withdrawsKey && !!stage?.[config.statKey]
  }
  return stage[config.titleKey] !== config.withdrawsKey
}

export const constructChart = ({ data, config }) => {
  if (!data?.length || !config) return null
  console.log("dataChartNihant", data, config);
  const categories = [...new Set(data.filter((item, index) => isStageValid(item, config, index)).map(item => item[config.titleKey]))].filter(Boolean)
  const series = [{
    name: config.title,
    data: categories.map((category, index) => ({
      y: data.find(item => item[config.titleKey] === category)?.[config.statKey],
      color: COLORS[index % COLORS.length]
    }))
  }]

  const chartOptions = {
    chart: {
      type: 'bar',
      // height: categories.length * 50,
      backgroundColor: 'transparent',
      options3d: {
        enabled: true,
        viewDistance: 10,
      },
      height: 552,
    },
    title: {
      text: null,
    },
    xAxis: {
      categories,
      opposite: true,
      gridLineWidth: 0,
      labels: {
        useHTML: true,
        formatter: function () {
          // Access the y value from series data using the position index
          const yValue = series[0]?.data?.[this.pos]?.y;
          return renderToStaticMarkup(
            <WidgetLabelText>
              {this.value}
              <br />
              <strong>{formatNumberThousandSeparatedWithoutCurrency(yValue, "compact")}</strong>
            </WidgetLabelText>
          )
        }
      }
    },
    yAxis: {
      title: {
        text: "",
      },
      labels: {
        enabled: false,
      },
      gridLineWidth: 0,
    },
    plotOptions: {
      bar: {
        borderRadius: 0,
        pointPadding: 0,
        groupPadding: 0,
        borderWidth: 0,
        depth: 100,
        dataLabels: {
          enabled: false,
          align: 'right',
          inside: false,
          x: 8,
          // formatter: function() {
          //   return formatNumberThousandSeparatedWithoutCurrency(this.y, "compact");
          // },
          style: {
            fontSize: '14px',
            fontWeight: '600',
            color: '#252F3F',
            textOutline: 'none'
          }
        },
        // groupZPadding: 20,
        states: {
          hover: {
            brightness: 0.1
          },
          inactive: {
            opacity: 1
          }
        }
      },
    },
    series,
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      style:{
        opacity: 1,
      },
      shared: true,
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            label={this.x}
            value={this.y.toLocaleString()}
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
  };

  return chartOptions
}

export const constructStats = ({ data, config }) => {
  if (!data?.length || !config) return null

  const stats = data
    .filter(item => isStageValid(item, config))
    .map(item => ({
      name: item[config.titleKey],
      value: item[config.statKey],
      drop: item[config.dropKey]
    }))

  return stats
}