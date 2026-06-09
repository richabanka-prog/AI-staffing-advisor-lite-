// Build Highcharts options for the "Your Hiring Funnel vs Benchmark" widget.
// Two paired areaspline series — "Your" funnel in green, "Benchmark" in purple.
// When showMissedEvents is true, the lighter *-total series renders behind the
// solid *-original series for each color.
//
// Keys on each data item:
//   "Funnel Stage", "Sort By"
//   "Original Values", "Total Values"
//   "benchmark_original_values", "benchmark_total_values"

const COLOR_YOURS_ORIGINAL = "#A5D6A7";
const COLOR_BENCH_ORIGINAL = "#525DC2";
// Missed events render as a single #388E3C outline series (no area fill).
const COLOR_MISSED_EVENTS = "#388E3C";

const LABEL_KEY = "Funnel Stage";

const toPoint = (item, valueKey) => {
  const y = item?.[valueKey];
  const num = Number(y);
  const val = Number.isFinite(num) ? (num === 0 ? 0.02 : num) : 0.02;
  return { y: val, name: item?.[LABEL_KEY] };
};

const seriesData = (data, valueKey) =>
  data.length
    ? [...data.map((item) => toPoint(item, valueKey)), toPoint(data[data.length - 1], valueKey)]
    : [];

export const constructFunnelChart = ({ data, showMissedEvents = false, onLoad }) => {
  if (!data?.length) return null;

  const yoursOriginal = seriesData(data, "Original Values");
  const yoursTotal = seriesData(data, "Total Values");
  const benchOriginal = seriesData(data, "benchmark_original_values");

  const series = [];

  // Render benchmark behind, then yours on top so the overlap reads correctly.
  series.push({
    name: "Benchmark",
    type: "areaspline",
    data: benchOriginal,
    color: COLOR_BENCH_ORIGINAL,
    fillOpacity: 0.85,
    zIndex: 2,
    states: { inactive: { opacity: 1 } },
  });
  series.push({
    name: "Your hiring funnel",
    type: "areaspline",
    data: yoursOriginal,
    color: COLOR_YOURS_ORIGINAL,
    fillOpacity: 0.85,
    zIndex: 4,
    states: { inactive: { opacity: 1 } },
  });
  // Missed events now render as a single outline series in #388E3C (no area fill)
  // instead of the previous full-area-filled "*-total" areasplines.
  if (showMissedEvents) {
    series.push({
      name: "Missed events",
      type: "spline",
      data: yoursTotal,
      color: COLOR_MISSED_EVENTS,
      lineWidth: 2,
      marker: { enabled: false },
      zIndex: 5,
      states: { inactive: { opacity: 1 } },
    });
  }

  return {
    chart: {
      height: 280,
      spacing: [0, 0, 0, 0],
      margin: [0, 0, 0, 0],
      plotBorderWidth: 0,
      backgroundColor: "transparent",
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
    credits: { enabled: false },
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
    tooltip: {
      shared: true,
      useHTML: true,
      formatter: function () {
        const stage = this.points?.[0]?.point?.name || "";
        const lines = this.points
          .filter(
            (p) =>
              p.series.name === "Your hiring funnel" ||
              p.series.name === "Benchmark" ||
              p.series.name === "Missed events"
          )
          .map(
            (p) =>
              `<div style="display:flex;align-items:center;gap:6px;"><span style="width:8px;height:8px;background:${p.series.color};border-radius:2px;"></span><span>${p.series.name}: <b>${Math.round(p.y)}</b></span></div>`
          )
          .join("");
        return `<div style="font-family:SF Pro Text;font-size:12px;"><div style="margin-bottom:4px;font-weight:600;">${stage}</div>${lines}</div>`;
      },
    },
    plotOptions: {
      areaspline: {
        marker: { enabled: false },
        lineWidth: 0,
      },
      series: { animation: false },
    },
    series,
  };
};

const formatDrop = (v) => {
  const n = parseFloat(v);
  if (!Number.isFinite(n)) return null;
  return `${Math.abs(Math.round(n * 100))}%`;
};

export const constructFunnelStats = ({ data }) => {
  if (!data?.length) return [];
  return data.map((item) => ({
    title: item[LABEL_KEY],
    yourValue: Math.round(Number(item["Original Values"]) || 0),
    yourDrop: formatDrop(item["Original Drop From Prev State"]),
    benchValue: Math.round(Number(item.benchmark_original_values) || 0),
    benchDrop: formatDrop(item.benchmark_original_drop_from_prev_state),
  }));
};
