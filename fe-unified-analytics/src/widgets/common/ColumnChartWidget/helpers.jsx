import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from '../../../components/common/ChartTooltip';

import { formatNumberThousandSeparatedWithoutCurrency } from '../../../utils/helpers';
import { formatDateForWidget, parseDateToCurrentTimezone } from '../../../utils/dateHelpers';
import { CHART_X_AXIS_LABEL_STYLES } from "../../../constants/AppConstants";

const parseSeconds = (secondsValue) => {
  const date = new Date(secondsValue * 1000);
  const [hours, mins, seconds] = date.toISOString().slice(11, 19).split(":");
  return `${hours !== "00" ? hours + "h " : ""}${mins}m  ${seconds}s`
}

const parseSecondsForLabel = (secondsValue) => {
  if (secondsValue <= 60) return `${parseInt(secondsValue)}s`
  return parseSeconds(secondsValue)
}

export const constructChart = ({ data, config, filter, filters }) => {
  if (!data?.length || !config) return null;

  let xAxisKey = config?.xAxisKey, yAxisKey, yAxisName = "", type;

  if (filter) {
    ({ key: yAxisKey, type } = filter);
  } else if (config?.yAxisKey) {
    yAxisKey = config.yAxisKey;
    type = config?.type || "number";
  } else if (filters?.metrics?.length) {
    xAxisKey = filters?.dimensions[0];
    yAxisKey = filters?.metrics[0];
    type = config?.type;
    yAxisName = filters?.metrics[0];
  }

  return {
    chart: {
      height: config?.chartHeight || 300,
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
        const value = (() => {
          if (type === "time") return parseSeconds(this.y);
          if (type === "percentage")
            return `${(Number(this.y) * 100).toFixed(2)}%`;
          return formatNumberThousandSeparatedWithoutCurrency(this.y);
        })();

        return renderToStaticMarkup(
          <ChartTooltip
            title={config?.xAxisType === "date" ? formatDateForWidget(this.x) : this.x}
            label={filter?.display || config?.yAxisLabel || this.series.name}
            value={value}
          />
        );
      },
    },
    xAxis: [
      {
        type: config?.xAxisType === "date" ? "datetime" : "category",
        ...(config?.xAxisType !== "date" && {
          categories: data.map(
            (item) => item?.[xAxisKey]
          ),
        }),
        tickLength: 0.8,
        lineColor: "rgba(0, 0, 0, 0.12)",
        lineWidth: 1,
        labels: {
          style: CHART_X_AXIS_LABEL_STYLES,
          formatter: function () {
            if (config?.xAxisType !== "date") return this.value;
            const d = parseDateToCurrentTimezone(this.value, "T");
            const day = d.getUTCDate();
            const month = d.toLocaleDateString("en-US", {
              month: "short",
              timeZone: "UTC",
            });
            return `${day} ${month}`;
          },
        },
      },
    ],
    yAxis: [
      {
        min: 0,
        title: {
          text: yAxisName,
          enabled: yAxisName !== "",
        },
        lineColor: "rgba(0, 0, 0, 0.12)",
        lineWidth: 1,
        labels: {
          style: CHART_X_AXIS_LABEL_STYLES,
          formatter: function () {
            if (type === "time") return parseSecondsForLabel(this.value);
            if (type === "percentage")
              return `${Number(this.value).toPrecision(2) * 100}%`;
            return formatNumberThousandSeparatedWithoutCurrency(this.value, "compact", 0, 0);
          },
        },
      },
    ],
    legend: {
      enabled: false,
    },
    series: [
      {
        name: yAxisName,
        data: config?.xAxisType === "date" ? data.map((item) => ({
          x: Date.parse(item[xAxisKey]),
          y: item?.[yAxisKey] || 0,
          color: "#6E78D9",
        })) :
          data.map(
            (item) => item?.[yAxisKey] || 0
          ),
        color: "#525DC2",
      },
    ],
    plotOptions: {
      series: {
        lineWidth: 1,
        borderRadiusTopLeft: "5px",
        borderRadiusTopRight: "5px",
        states: {
          inactive: {
            opacity: 1,
          },
        },
      },
      column: {
        maxPointWidth: 20,
      },
    },
  };
}
