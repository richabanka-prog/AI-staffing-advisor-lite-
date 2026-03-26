import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../components/common/ChartTooltip";

import { formatPredictiveMetrics } from "../../../utils/predictiveAnalyticsFormatters";
import { formatDateForWidget } from "../../../utils/dateHelpers";

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#388E3C1F"],
    [1, "#388E3C80"],
  ],
};

const gradientPrimary = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#E8EAF6"],
    [1, "#FFFFFF00"],
  ],
};

const constructChart = (data, config) => {
  const colorChart = config?.showPrimaryGradient ? gradientPrimary : gradient;
  const lineColor = config?.showPrimaryGradient ? "#303F9F" : "#388E3C";
  if (!data?.length || !config) return null;

  const parsedData = (() => {
    if (config?.parseFromPrevCurrent && !config?.timelineView) {
      return data.filter((item) => item[config?.prevCurrentKey] === "Current");
    }
    return data;
  })();

  const isEmpty = parsedData?.every((item) => !item[config?.key]);
  if (!parsedData?.length || isEmpty) return null;
  const sortedData = parsedData.sort(
    (a, b) => new Date(a[config?.dateKey]) - new Date(b[config?.dateKey])
  );

  return {
    chart: {
      type: "area",
      height: 120,
    },
    credits: {
      enabled: false,
    },
    title: {
      text: "",
    },
    yAxis: {
      min: 0,
      title: {
        enabled: false,
      },
      visible: false,
      labels: {
        enabled: false,
      },
    },
    xAxis: [
      {
        type: "datetime",
        labels: {
          enabled: false,
        },
        lineColor: "#C5CAE9",
        lineWidth: 1,
        tickLength: 0,
      },
    ],
    tooltip: {
      useHTML: true,
      style: {
        fontSize: "10px",
        fontFamily: "San Francisco",
      },
      formatter: function () {
        const formattedDate = formatDateForWidget(this.x);
        const label = this.series.name;
        const value = formatPredictiveMetrics({ value: this.y, column: label });

        return `${formattedDate}<br/> <b>${label}: ${value}</b>`;

        // return renderToStaticMarkup(
        //   <ChartTooltip
        //     title={formattedDate}
        //     label={label}
        //     value={value}
        //   />
        // );
      },
    },
    legend: {
      enabled: false,
    },
    plotOptions: {
      area: {
        marker: {
          enabled: sortedData?.length === 1,
        },
      },
      series: {
        label: {
          enabled: false,
        },
      },
    },
    series: [
      {
        name: config?.title,
        data: sortedData.map((item) => ({
          x: Date.parse(item[config.dateKey]),
          y: parseFloat(item[config.key]),
        })),
        color: colorChart,
        lineColor: lineColor,
      },
    ],
  };
};

const parseDiff = (data, config) => {
  if (!!config?.parseFromPrevCurrent && !config?.timelineView) {
    const current = data.filter((item) => item[config?.prevCurrentKey] === "Current");
    const previous = data.filter((item) => item[config?.prevCurrentKey] === "Previous");
    if (!current?.length || !previous?.length) return null;
    const currentValue = (() => {
      let val = current.reduce((acc, item) => acc + parseFloat(item?.[config?.key]) || 0, 0);
      if (config?.type === "average") {
        val = val / current.length;
      }
      return val;
    })();
    const previousValue = (() => {
      let val = previous.reduce((acc, item) => acc + parseFloat(item?.[config?.key]) || 0, 0);
      if (config?.type === "average") {
        val = val / previous.length;
      }
      return val;
    })();
    if (isNaN(previousValue) || isNaN(currentValue)) return null;
    if (previousValue === 0) return null;
    if (previousValue === 0 && currentValue === 0) return null;
    if (previousValue === currentValue) {
      return {
        value: "No change from previous period",
      };
    }
    const diff = ((currentValue - previousValue) / previousValue) * 100;
    const icon = (() => {
      if (config?.diffType === "normal" || !config?.diffType) {
        return diff > 0 ? "greenUp" : "redDown";
      }
      return diff > 0 ? "redUp" : "greenDown";
    })();
    return {
      value:
        (Math.abs(diff) < 1
          ? Math.abs(diff).toFixed(2).toLocaleString()
          : Math.abs(Math.round(diff))) + "% from previous period",
      icon,
    };
  } else if (!!config?.timelineView) {
    if (!data?.length || !config) return null;
    const sortedData = data.sort(
      (a, b) => new Date(a[config?.dateKey]) - new Date(b[config?.dateKey])
    );
    const currentValue = parseFloat(sortedData?.at(-1)?.[config?.key]);
    const previousValue = parseFloat(sortedData?.[0]?.[config?.key]);
    if (isNaN(previousValue) || isNaN(currentValue)) return null;
    if (previousValue === 0) return null;
    if (previousValue === 0 && currentValue === 0) return null;
    if (previousValue === currentValue) {
      return {
        value: "No change from previous period",
      };
    }
    const diff = ((currentValue - previousValue) / previousValue) * 100;
    const icon = (() => {
      if (config?.diffType === "normal" || !config?.diffType) {
        return diff > 0 ? "greenUp" : "redDown";
      }
      return diff > 0 ? "redUp" : "greenDown";
    })();

    return {
      value:
        (Math.abs(diff) < 1
          ? Math.abs(diff).toFixed(2).toLocaleString()
          : Math.abs(Math.round(diff))) + "% from previous period",
      icon,
    };
  }
};

export const parseStat = ({ data, config }) => {
  if (!data?.length || !config) return null;

  if (config?.parseFromPrevCurrent && !config?.timelineView) {
    const current = data.filter((item) => item[config?.prevCurrentKey] === "Current");
    if (!current?.length) return null;
    const value = (() => {
      const val = current.reduce((acc, item) => acc + parseFloat(item?.[config?.key]) || 0, 0);
      if (config?.type === "number") {
        return formatPredictiveMetrics({ value: Math.round(val), column: config?.title });
      }
      if (config?.type === "average") {
        return formatPredictiveMetrics({ value: val / current.length, column: config?.title });
      }
    })();

    const chart = constructChart(data, config);
    const diff = parseDiff(data, config);
    return {
      value,
      chart: current?.length > 1 ? chart : null,
      diff,
    };
  } else if (!!config?.timelineView) {
    const sortedData = data.sort(
      (a, b) => new Date(a[config?.dateKey]) - new Date(b[config?.dateKey])
    );
    const last = sortedData?.at(-1);
    const value = (() => {
      const val = parseFloat(last?.[config?.key]);
      if (!val) return "N/A";
      return formatPredictiveMetrics({ value: val, column: config?.title });
    })();
    const chart = constructChart(sortedData, config);
    const diff = parseDiff(sortedData, config);
    return {
      value,
      chart,
      diff,
    };
  } else {
    const value = (() => {
      if (config?.type === "number") {
        const value = data.reduce((acc, item) => acc + parseFloat(item?.[config?.key]) || 0, 0);
        if (!value) return "N/A";
        return formatPredictiveMetrics({ value: Math.round(value), column: config?.title });
      }
      if (config?.type === "average") {
        const value = Math.round(
          data.reduce((acc, item) => acc + parseFloat(item?.[config?.key] || 0), 0) / data.length
        );
        if (!value) return "N/A";
        return formatPredictiveMetrics({ value: value, column: config?.title });
      }
    })();

    const chart = constructChart(data, config);
    const diff = parseDiff(data, config);
    return {
      value,
      chart,
      diff,
    };
  }
};
