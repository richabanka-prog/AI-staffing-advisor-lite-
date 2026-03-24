import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";
import { formatDateForWidget, parseDateToCurrentTimezone } from "../../../utils/dateHelpers";
import { formatDiff } from "../../../utils/formatters";
import { CHART_X_AXIS_LABEL_STYLES } from "../../../constants/AppConstants";

const TICK_INTERVAL_PER_DAY = 24 * 3600 * 1000;

const getCurrentData = (data, config) => {
  if (!data?.length || !config) return [];
  return data?.filter((item) => item?.[config.prevCurrentKey] === "Current");
};

const getPreviousData = (data, config) => {
  if (!data?.length || !config) return [];
  return data?.filter((item) => item?.[config.prevCurrentKey] === "Previous");
};

export const getStats = (data, config, selection) => {
  if (!data?.length || !config || !selection) return null;

  const title = selection?.metric?.display.toLocaleLowerCase().includes("total")
    ? selection.metric.display
    : `Total ${selection.metric.display}`;

  const totalCurrentStat = getCurrentData(data, config).reduce((acc, item) => {
    return (acc += parseInt(item?.[config.plotKey] || 0));
  }, 0);

  const totalPreviousStat = getPreviousData(data, config).reduce((acc, item) => {
    return (acc += parseInt(item?.[config.plotKey] || 0));
  }, 0);

  const diff = ((totalCurrentStat - totalPreviousStat) / totalPreviousStat) * 100;
  return {
    title,
    value: formatNumberThousandSeparatedWithoutCurrency(totalCurrentStat),
    diff: formatDiff({
      diff: Number(diff.toFixed(2)),
    }),
  };
};

export const constructChart = (data, config, filter) => {
  if (!data?.length || !config || !filter) return null;

  return {
    chart: {
      height: config?.chartHeight || 200,
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    yAxis: {
      title: {
        enabled: false,
      },
      min: 0,
      labels: {
        // enabled: false
      },
    },
    xAxis: [
      {
        type: "datetime",
        tickLength: 0.8,
        tickInterval: TICK_INTERVAL_PER_DAY,
        lineColor: "rgba(0, 0, 0, 0.12)",
        lineWidth: 1,
        labels: {
          style: CHART_X_AXIS_LABEL_STYLES,
          formatter: function () {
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
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={formatDateForWidget(this.x)}
            label={filter?.metric?.display}
            value={formatNumberThousandSeparatedWithoutCurrency(this.y)}
          />
        );
      },
    },
    legend: {
      enabled: false,
    },
    series: [
      {
        name: config?.title,
        data: getCurrentData(data, config).map((item) => ({
          y: item[config.plotKey],
          x: Date.parse(item[config.xAxisKey]),
        })),
        color: config?.lineChartColor,
      },
    ],
  };
};
