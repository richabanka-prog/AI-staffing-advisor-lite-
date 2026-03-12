import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../utils/helpers";

export const LEGENDS = [
  { label: "Funnel bottleneck orders", color: "#7681E8" },
  { label: "Healthy Orders", color: "#C5CAE9" },
];

export const BOTTLENECK_MESSAGE =
  " stage shows the largest drop-off compared to healthy orders, indicating a potential ";

// const STAGE_MAP = {
//   "sourcing": "Sourced",
//   "submission": "Submissions",
//   "interview": "Interview",
//   "offer": "Offer",
//   "hired": "Hired",
//   "confirmed": "Confirmed",
// }

export const constructStats = ({ data, config, insight }) => {
  return data.map((item) => {
    const bottleneckStage = insight?.["Dimension Value"];
    return {
      title: item[config.labelKey],
      value: formatNumberThousandSeparatedWithoutCurrency(
        item[config.valueKey],
        "compact",
      ),
      drop: !!item[config.dropKey] ? item[config.dropKey] : null,
      overallValue: formatNumberThousandSeparatedWithoutCurrency(
        item[config.overallValueKey],
        "compact",
      ),
      overallDrop: !!item[config.overallDropKey]
        ? item[config.overallDropKey]
        : null,
      isBottleneck: item[config.labelKey] === bottleneckStage,
    };
  });
};

const getSeriesData = (data, config) => {
  if (!data?.length || !config) return null;

  const entries = [
    ...data.map((item) => ({
      y: item[config.valueKey] === 0 ? 0.02 : item[config.valueKey],
      name: item[config.labelKey],
      drop: item[config.dropKey] || null,
    })),
    {
      y:
        data[data.length - 1][config.valueKey] === 0
          ? 0.02
          : data[data.length - 1][config.valueKey],
      name: data[data.length - 1][config.labelKey],
      drop: data[data.length - 1][config.dropKey] || null,
    },
  ];

  const overallSeries = [
    ...data.map((item) => ({
      y:
        item[config.overallValueKey] === 0
          ? 0.02
          : item[config.overallValueKey],
      name: item[config.labelKey],
      drop: item[config.overallDropKey] || null,
    })),
    {
      y:
        data[data.length - 1][config.overallValueKey] === 0
          ? 0.02
          : data[data.length - 1][config.overallValueKey],
      name: data[data.length - 1][config.labelKey],
      drop: data[data.length - 1][config.overallDropKey] || null,
    },
  ];

  const seriesData = [
    {
      type: "areaspline",
      data: entries,
      color: "#7681E8",
      states: {
        inactive: {
          opacity: 1,
        },
      },
    },
    {
      type: "areaspline",
      data: overallSeries,
      color: "#C5CAE94D",
      states: {
        inactive: {
          opacity: 1,
        },
      },
    },
  ];

  return seriesData;
};

export const constructChart = ({ data, config, onLoad }) => {
  if (!data?.length || !config) return null;

  const chartOptions = {
    chart: {
      height: 300,
      spacing: [0, 0, 0, 0],
      margin: [0, 0, 0, 0],
      plotBorderWidth: 0,
      events: {
        render() {
          onLoad(this.plotSizeX);
        },
      },
    },
    title: {
      text: "",
    },
    xAxis: {
      legend: {
        enabled: false,
      },
      labels: {
        enabled: false,
      },
      plotLines: data.map((item, index) => ({
        value: index + 1,
        color: "#EFF3F8",
        width: 1,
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
      legend: {
        enabled: false,
      },
      // type: "logarithmic",
    },
    legend: {
      enabled: false,
    },
    tooltip: {
      useHTML: true,
      followPointer: true,
      backgroundColor: "transparent",
      borderWidth: 0,
      shadow: false,
      padding: 0,
      shared: true,
      style: {
        color: "#3D4759",
      },
      formatter: function () {
        const [entry, overall] = this.points;
        const entryValue = formatNumberThousandSeparatedWithoutCurrency(
          entry.y === 0.02 ? 0 : entry.y,
        );
        const overallValue = formatNumberThousandSeparatedWithoutCurrency(
          overall.y === 0.02 ? 0 : overall.y,
        );
        const entryDrop = entry.point.drop;
        const overallDrop = overall.point.drop;

        const rows = [
          {
            color: "#7681E8",
            label: "Funnel bottleneck orders",
            value: entryValue,
            drop: entryDrop,
          },
          {
            color: "#C5CAE9",
            label: "Healthy orders",
            value: overallValue,
            drop: overallDrop,
          },
        ];

        const rowsHtml = rows
          .map(
            (row) => `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:4px;">
            <div style="display:flex;align-items:center;gap:6px;">
              <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${
                row.color
              };flex-shrink:0;"></span>
              <span style="font-size:10px;font-weight:400;color:#3D4759;line-height:16px;white-space:nowrap;">${
                row.label
              }</span>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span style="font-size:10px;font-weight:600;color:#3D4759;">${
                row.value
              }</span>
              ${
                row.drop !== null
                  ? `<span style="font-size:10px;font-weight:500;color:#D32F2F;display:flex;align-items:center;gap:2px;">${row.drop} ↓</span>`
                  : ""
              }
            </div>
          </div>
        `,
          )
          .join("");

        return `
          <div style="position:relative;background:#ffffff;border:1px solid #E2E8F0;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.08);padding:12px 12px 14px 12px;font-family:'SF Pro Text','San Francisco',sans-serif;">
            <div style="font-size:13px;font-weight:600;color:#3D4759;margin-bottom:8px;text-transform:capitalize;">${this.key}</div>
            ${rowsHtml}
            <div style="position:absolute;left:50%;bottom:-8px;transform:translateX(-50%);width:0;height:0;border-left:8px solid transparent;border-right:8px solid transparent;border-top:8px solid #E2E8F0;"></div>
            <div style="position:absolute;left:50%;bottom:-6px;transform:translateX(-50%);width:0;height:0;border-left:6px solid transparent;border-right:6px solid transparent;border-top:6px solid #ffffff;"></div>
          </div>
        `;
      },
    },
    credits: {
      enabled: false,
    },
    plotOptions: {
      areaspline: {
        marker: {
          enabled: false,
        },
      },
      // series: {
      //   stacking: "stream",
      // }
    },
    series: getSeriesData(data, config),
  };

  return chartOptions;
};
