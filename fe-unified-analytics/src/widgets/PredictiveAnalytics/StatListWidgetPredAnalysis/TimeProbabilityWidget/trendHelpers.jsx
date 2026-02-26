import { renderToStaticMarkup } from "react-dom/server";
import ChartTooltip from "../../../../components/common/ChartTooltip";
import { formatPredictiveMetrics } from "../../../../utils/predictiveAnalyticsFormatters";
import { formatDateForWidget } from "../../../../utils/dateHelpers";

const gradient = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#E8EAF6"],
    [1, "#FFFFFF00"],
  ],
};

/**
 * Constructs a mini sparkline chart for the metric
 */
const constructMiniChart = (data, config) => {
  if (!data?.length || !config) return null;

  const sortedData = [...data].sort(
    (a, b) => new Date(a[config.dateKey]) - new Date(b[config.dateKey])
  );

  const isEmpty = sortedData.every((item) => !item[config.key]);
  if (isEmpty) return null;

  return {
    chart: {
      type: "area",
      height: 84,
      margin: [2, 0, 2, 0],
      backgroundColor: "transparent",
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
      gridLineWidth: 0,
    },
    xAxis: {
      type: "datetime",
      labels: {
        enabled: false,
      },
      // lineWidth: 0,
      // tickLength: 0,
      // visible: false,
      lineColor: "#C5CAE9",
        lineWidth: 1,
        tickLength: 0,
    },
    tooltip: {
      // enabled: true,
      // useHTML: true,
      // backgroundColor: "rgba(31, 31, 31, 0.9)",
      // formatter: function () {
      //   const formattedDate = formatDateForWidget(this.x);
      //   const label = config.title;
      //   const value = formatPredictiveMetrics({ value: this.y, column: label });

      //   return renderToStaticMarkup(
      //     <ChartTooltip title={formattedDate} label={label} value={value} />
      //   );
      // },

      style: {
        opacity: 1,
        fontSize: "10px",
        zIndex: 999
      },
      shape: "callout",
      formatter: function () {
        const formattedDate = formatDateForWidget(this.x);
        const label = config.title;
        const value = formatPredictiveMetrics({ value: this.y, column: label });
        return `${formattedDate}<br/> <b>${label}: ${value}</b>`;
      },
    },
    legend: {
      enabled: false,
    },
    plotOptions: {
      area: {
        marker: {
          enabled: false,
        },
        lineWidth: 1.5,
        states: {
          hover: {
            lineWidth: 1.5,
          },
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
        name: config.title,
        data: sortedData.map((item) => ({
          x: Date.parse(item[config.dateKey]),
          y: parseFloat(item[config.key]),
        })),
        color: gradient,
        lineColor: "#303F9F",
      },
    ],
  };
};

/**
 * Calculates the change between latest value and value from 30 days back
 */
const calculateChange = (data, config) => {
  if (!data?.length || data.length < 2) return null;

  const sortedData = [...data].sort(
    (a, b) => new Date(a[config.dateKey]) - new Date(b[config.dateKey])
  );

  // Get the latest value
  const latestItem = sortedData[sortedData.length - 1];
  const latestValue = parseFloat(latestItem[config.key]);

  // Get value from approximately 30 days back
  // Since we have 60 days of data, the 30th item from the end should be ~30 days back
  const compareIndex = Math.max(0, sortedData.length - 31);
  const compareItem = sortedData[compareIndex];
  const compareValue = parseFloat(compareItem[config.key]);

  if (isNaN(latestValue) || isNaN(compareValue)) return null;
  if (compareValue === 0) return null;

  const diff = ((latestValue - compareValue) / compareValue) * 100;

  if (latestValue === compareValue) {
    return {
      value: "N/A",
      icon: null,
    };
  }

  const icon = (() => {
    if (config.diffType === "normal" || !config.diffType) {
      return diff > 0 ? "greenUp" : "redDown";
    }
    // For metrics where decrease is good (like time to fill)
    return diff > 0 ? "redUp" : "greenDown";
  })();

  const formattedDiff =
    Math.abs(diff) < 1
      ? Math.abs(diff).toFixed(1)
      : Math.abs(Math.round(diff)).toString();

  const compareValueString = () => { 
    if (config.key === "Average Time to Fill(in days)") {
      return `(${Math.abs(Math.round(compareValue))}d)`;
    }
    if (config.key === "Fill Probability") {
      // Format as percentage with 1 decimal, strip trailing zeros
      return `(${parseFloat((compareValue * 100).toFixed(1))})`;
    }
    return "";
  };
  return {
    value: `${formattedDiff} % ${compareValueString()}`,
    icon,
  };
};



/**
 * Parses trend data for the Time & Probability widget
 * Uses the latest date's data for current values and compares with 30 days back
 */
export const parseTrendStatList = ({ data, config }) => {
  if (!data?.length || !config) return [];

  // Filter to only "Current" data if needed
  const currentData = config.parseFromPrevCurrent
    ? data.filter((item) => item[config.prevCurrentKey] === "Current")
    : data;

  if (!currentData?.length) return [];

  // Sort by date
  const sortedData = [...currentData].sort(
    (a, b) => new Date(a[config.dateKey]) - new Date(b[config.dateKey])
  );

  // Get the latest item for current values
  const latestItem = sortedData[sortedData.length - 1];

  const metrics = config.metrics?.map((metric) => {
    const metricConfig = {
      ...metric,
      dateKey: config.dateKey,
      prevCurrentKey: config.prevCurrentKey,
    };

    // Get current value from latest item
    let value = latestItem[metric.key];
    if (value === null || value === undefined || value === "") {
      value = "N/A";
    } else {
      value = formatPredictiveMetrics({ value, column: metric.title });
    }

    // Calculate change from 30 days back
    const change = calculateChange(sortedData, metricConfig);

    // Build mini chart
    const chartOptions = constructMiniChart(sortedData, metricConfig);

    return {
      title: metric.title,
      value,
      change,
      chartOptions,
      icon: metric.icon,
    };
  });

  return metrics;
};
