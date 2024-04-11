import { renderToStaticMarkup } from "react-dom/server"
import ChartTooltip from "../../../components/common/ChartTooltip"
import { formatNumberThousandSeparatedWithoutCurrency, getFormattedDate } from "../../../utils/helpers"

export const SUPPLY_COLOR = "#485ABB"
export const DEMAND_COLOR = "#64B5F6"

export const constructChartOptions = (data, config, isRatio = false) => {
  if (!data?.length || !config) return null

  const {
    dateTargetKey,
    dateValueKey,
    demandTargetKey,
    demandValueKey,
    supplyTargetKey,
    supplyValueKey
  } = config

  let series

  if (!isRatio) {
    series = [
      {
        name: 'Demand',
        data: data.map(item => ({
          x: Date.parse(item[dateTargetKey][dateValueKey]),
          y: item[demandTargetKey][demandValueKey] || 0,
          color: DEMAND_COLOR,
          name: "Demand",
        })),
      },
      {
        name: 'Supply',
        data: data.map(item => ({
          x: Date.parse(item[dateTargetKey][dateValueKey]),
          y: item[supplyTargetKey][supplyValueKey] || 0,
          color: SUPPLY_COLOR,
          name: "Supply",
        })),
      },
    ]
  } else {
    series = [
      {
        name: "Supply demand ratio",
        type: "area",
        lineWidth: 3,
        marker: {
          enabled: !!data && data.length === 1,
        },
        fillColor: "rgba(198, 208, 255, 0.3)",
        data: data.map((item) => ({
          x: Date.parse(item[dateTargetKey][dateValueKey]),
          y: item[supplyTargetKey][supplyValueKey] || 0,
        })),
      },
    ]
  }

  return {
    chart: {
      height: 200,
      type: "column",
      panning: true,
      panKey: "shift",
      zoomType: "x",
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
        const formattedDate = getFormattedDate(this.x)
        const entryFromData = data.find(item => Date.parse(item[dateTargetKey][dateValueKey]) === this.x)
        console.log({ entryFromData })
        const demandValue = entryFromData[demandTargetKey][demandValueKey]
        const supplyValue = entryFromData[supplyTargetKey][supplyValueKey]

        const multiSeriesList = [
          {
            label: "Demand",
            value: formatNumberThousandSeparatedWithoutCurrency(demandValue, "standard", 0, 0),
          },
          {
            label: "Supply",
            value: formatNumberThousandSeparatedWithoutCurrency(supplyValue, "standard", 0, 0),
          },
        ];

        return renderToStaticMarkup(
          <ChartTooltip
            title={formattedDate}
            multiSeriesList={multiSeriesList}
          />
        );
      },
    },
    xAxis: [
      {
        type: "datetime",
        tickLength: 0.8,
        labels: {
          formatter: function () {
            const d = new Date(this.value);
            const month = d.toLocaleDateString("en-US", {
              month: "short",
              timeZone: "UTC",
            });
            return `${d.getUTCDate()} ${month}`;
          },
        },
      },
    ],
    yAxis: [
      {
        min: 0,
        title: {
          enabled: false,
        },
      },
    ],
    legend: {
      enabled: false,
    },
    series,
    plotOptions: {
      series: {
        lineWidth: 2,
        borderRadiusTopLeft: "5px",
        borderRadiusTopRight: "5px",
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },
      column: {
        maxPointWidth: 40,
      },
    },
  };
}
