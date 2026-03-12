import { renderToStaticMarkup } from "react-dom/server";

import ChartTooltip from "../../../../components/common/ChartTooltip";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../utils/helpers";

/**
 * Format drop value: if number (e.g. 0.74626), show as percentage "74.63%"; otherwise return as-is.
 * Returns null for negative drop (value increased vs previous stage) - we do not show negative drop-off.
 */
const formatDrop = (drop) => {
  if (drop == null || drop === "") return null;
  if (typeof drop === "number" && !Number.isNaN(drop)) {
    if (drop < 0) return null;
    return `${(drop * 100).toFixed(2)}%`;
  }
  const str = String(drop).trim();
  const parsed = parseFloat(str);
  if (!Number.isNaN(parsed) && parsed < 0) return null;
  return str;
};

/**
 * Build stats for single-funnel view: one row per stage with title, value, drop.
 * Drop is only set when positive (drop-off); negative (increase) is not shown.
 */
export const constructStats = ({ data, config }) => {
  if (!data?.length || !config) return [];
  return data.map((item) => ({
    title: item[config.labelKey],
    value: formatNumberThousandSeparatedWithoutCurrency(
      item[config.valueKey],
      "compact",
    ),
    drop: formatDrop(item[config.dropKey]),
  }));
};

/**
 * Build Highcharts options: main series (Original Values), optional second series (Total Values when showMissedEvents).
 * Vertical plot lines have high zIndex so they stay on top.
 */
export const constructChart = ({
  data,
  config,
  onLoad,
  showMissedEvents = false,
}) => {
  if (!data?.length || !config) return null;

  const toPoint = (item, valueKey) => {
    const y = item[valueKey];
    const num = Number(y);
    const val = num === 0 ? 0.02 : num;
    return { y: val, name: item[config.labelKey] };
  };

  const mainSeriesData = [
    ...data.map((item) => toPoint(item, config.valueKey)),
    toPoint(data[data.length - 1], config.valueKey),
  ];

  const totalValueKey = config.totalValueKey;
  const hasTotalSeries = showMissedEvents && totalValueKey;

  const totalSeriesData = hasTotalSeries
    ? [
        ...data.map((item) => toPoint(item, totalValueKey)),
        toPoint(data[data.length - 1], totalValueKey),
      ]
    : null;

  const series = [];
  if (hasTotalSeries && totalSeriesData) {
    series.push(
      {
        name: "Total Values",
        type: "areaspline",
        data: totalSeriesData,
        color: "#D9D9D9",
        fillOpacity: 1,
        zIndex: 1,
        states: { inactive: { opacity: 1 } },
      },
      {
        name: "Original Values",
        type: "areaspline",
        data: mainSeriesData,
        color: "#525DC2",
        fillOpacity: 1,
        zIndex: 2,
        states: { inactive: { opacity: 1 } },
      },
    );
  } else {
    series.push({
      name: "Original Values",
      type: "areaspline",
      data: mainSeriesData,
      color: "#525DC2",
      fillOpacity: 1,
      states: { inactive: { opacity: 1 } },
    });
  }

  const chartOptions = {
    chart: {
      height: 280,
      spacing: [0, 0, 0, 0],
      margin: [0, 0, 0, 0],
      plotBorderWidth: 0,
      events: {
        render() {
          const newWidth = this.plotSizeX;
          if (newWidth !== this._lastWidth) {
            this._lastWidth = newWidth;
            onLoad?.(newWidth);
          }
        },
      },
    },
    title: { text: "" },
    xAxis: {
      labels: { enabled: false },
      plotLines: data.map((_, index) => ({
        value: index + 1,
        color: "#CBD5E0",
        width: 1,
        zIndex: 15,
      })),
      lineWidth: 0,
      tickLength: 0,
      minPadding: 0,
      maxPadding: 0,
      gridLineWidth: 0,
    },
    yAxis: {
      visible: false,
      min: 0.01,
    },
    legend: { enabled: false },
    shared: true,
    tooltip: {
      useHTML: true,
      followPointer: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      outside: true,
      formatter: function () {
        const chart = this.series.chart;
        const pointIndex = this.point.index;

        // Get both series directly from the chart
        const totalSeries = chart.series.find((s) => s.name === "Total Values");
        const originalSeries = chart.series.find(
          (s) => s.name === "Original Values",
        );

        // Get values at the current point index
        const totalValue = totalSeries?.data[pointIndex]?.y;
        const originalValue = originalSeries?.data[pointIndex]?.y;

        // Handle the 0.02 placeholder for zero
        const finalTotal = totalValue === 0.02 ? 0 : totalValue ?? 0;
        const finalOriginal = originalValue === 0.02 ? 0 : originalValue ?? 0;

        // Calculate Missed Events
        const missedValue = finalTotal - finalOriginal;

        // Build the list
        const multiSeriesList = [
          {
            label: "Original",
            value: formatNumberThousandSeparatedWithoutCurrency(finalOriginal),
          },
        ];

        // Only show Missed Events if Total Values series exists
        if (totalSeries) {
          multiSeriesList.push({
            label: "Missed Events",
            value: formatNumberThousandSeparatedWithoutCurrency(missedValue),
          });
        }

        const title = this.point?.name || this.key || "";
        return renderToStaticMarkup(
          <ChartTooltip title={title} multiSeriesList={multiSeriesList} />,
        );
      },
    },
    credits: { enabled: false },
    plotOptions: {
      areaspline: {
        marker: { enabled: false },
      },
    },
    series,
  };

  return chartOptions;
};
