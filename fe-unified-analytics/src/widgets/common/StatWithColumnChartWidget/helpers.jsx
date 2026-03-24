import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { formatNumberThousandSeparatedWithoutCurrency } from "../../../utils/helpers";
import { formatDateForWidget, parseDateToCurrentTimezone } from "../../../utils/dateHelpers";
import { CHART_X_AXIS_LABEL_STYLES } from "../../../constants/AppConstants";

const TICK_INTERVAL_PER_DAY = 24 * 3600 * 1000;

export const parseOptions = (optionsStr, config) => {
  const defaultOpt = config.defaultOption;
  try {
    const optArr = JSON.parse(optionsStr);
    if (!optArr || !optArr?.length === 0) return [defaultOpt];
    return [
      defaultOpt,
      ...optArr.map((item) => ({
        display: item,
        key: item,
      })),
    ];
  } catch (e) {
    return [defaultOpt];
  }
};

const getDesciptionFields = (diff, config) => {
  if (diff === Infinity) {
    return {
      text: "",
    };
  }
  if (diff === 0) {
    return {
      text: "No change from previous period",
    };
  } else if (!!diff) {
    const img = diff >= 0 ? "greenUp" : "redDown";
    return {
      icon: img,
      text: `${Math.abs(diff.toFixed(2))}% from previous period`,
    };
  }
};

const getCurrentData = (data, config) => {
  if (!data?.length || !config) return [];
  return data?.filter((item) => item?.[config.prevCurrentKey] === "Current");
};

const getPreviousData = (data, config) => {
  if (!data?.length || !config) return [];
  return data?.filter((item) => item?.[config.prevCurrentKey] === "Previous");
};

export const getStats = (data, config, selection, filter) => {
  if (!data?.length || !config || !filter) return null;

  const isTrigger =
    config?.filters?.find((item) => item?.name === config?.statTargetFilter)?.type === "trigger";

  const plotKey = isTrigger ? config?.plotKey : selection?.key;

  const currentData = getCurrentData(data, config);
  const previousData = getPreviousData(data, config);

  const totalVisitorsCurrent = currentData.reduce(
    (acc, item) => (acc += parseInt(item?.[plotKey] || 0)),
    0
  );
  const totalVisitorsPrevious = previousData.reduce(
    (acc, item) => (acc += parseInt(item?.[plotKey] || 0)),
    0
  );

  const diffPercent =
    ((totalVisitorsCurrent - totalVisitorsPrevious) / totalVisitorsPrevious) * 100;

  const title = (() => {
    if (!config.statPrefix) return selection?.display || "";
    if (selection?.display?.toLocaleLowerCase()?.includes(config.statPrefix.toLocaleLowerCase()))
      return selection.display;
    return `${config.statPrefix} ${selection?.display || ""}`;
  })();

  const stats = {
    title,
    value: formatNumberThousandSeparatedWithoutCurrency(totalVisitorsCurrent),
    description: getDesciptionFields(diffPercent, config),
  };

  return stats;
};

const parseChartData = (data, config, selection, filter) => {
  if (!data?.length || !config || !filter || !selection) return [];

  const { xAxisKey } = config;

  const isTrigger =
    config?.filters?.find((item) => item?.name === config?.statTargetFilter)?.type === "trigger";

  const plotKey = isTrigger ? config?.plotKey : selection?.key;

  let chartData = data;
  if (!!config?.parsePeriods) {
    chartData = getCurrentData(data, config);
  }
  return chartData.map((item) => ({
    x: Date.parse(item[xAxisKey]),
    y: item[plotKey] || 0,
    color: config?.chartColor || "#6E78D9",
  }));
};

export const constructChart = ({ data, config, selection, filter }) => {
  if (!data?.length || !config) return null;

  const chartData = parseChartData(data, config, selection, filter);

  return {
    chart: {
      height: config?.chartHeight || 160,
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
        return renderToStaticMarkup(
          <ChartTooltip
            title={formatDateForWidget(this.x)}
            value={formatNumberThousandSeparatedWithoutCurrency(this.y)}
            label={selection?.display || ""}
          />
        );
      },
    },
    xAxis: [
      {
        type: "datetime",
        tickLength: 0.8,
        tickInterval: TICK_INTERVAL_PER_DAY,
        minPadding: 0.05,
        maxPadding: 0.05,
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
    yAxis: {
      min: 0,
      visible: false,
      title: {
        enabled: false,
      },
    },
    legend: {
      enabled: false,
    },
    series: [
      {
        name: "Demand",
        data: chartData,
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
};
