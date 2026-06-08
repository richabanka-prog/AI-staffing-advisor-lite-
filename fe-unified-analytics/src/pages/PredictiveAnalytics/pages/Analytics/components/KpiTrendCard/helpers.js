const AREA_GRADIENT = {
  linearGradient: { x1: 0, x2: 0, y1: 0, y2: 1 },
  stops: [
    [0, "#303F9F33"],
    [1, "#303F9F00"],
  ],
};

import { formatPredictiveMetrics } from "../../../../../../utils/predictiveAnalyticsFormatters";
import { formatDateForWidget } from "../../../../../../utils/dateHelpers";

const LINE_COLOR = "#303F9F";
const BENCHMARK_LINE_COLOR = "#94A3B8";

// Resolve a key from an object using a list of candidate keys, falling back
// to a case-insensitive match if no exact key hits. Returns the actual key
// present on the row (or null if no match).
const resolveKey = (row, candidates) => {
  if (!row) return null;
  const list = Array.isArray(candidates) ? candidates : [candidates];
  for (const key of list) {
    if (key in row) return key;
  }
  const rowKeys = Object.keys(row);
  for (const key of list) {
    const match = rowKeys.find((k) => k.toLowerCase() === String(key).toLowerCase());
    if (match) return match;
  }
  return null;
};

export const buildSparklineOptions = ({ data, valueKey, dateKey, benchmarkKey, metricTitle }) => {
  if (!data?.length) return null;

  const sampleRow = data[0] || {};
  const resolvedDate = resolveKey(sampleRow, dateKey) || dateKey;
  const resolvedVal = resolveKey(sampleRow, valueKey) || valueKey;
  const resolvedBench = benchmarkKey ? resolveKey(sampleRow, benchmarkKey) || benchmarkKey : null;

  const sorted = [...data].sort((a, b) => new Date(a[resolvedDate]) - new Date(b[resolvedDate]));

  const mainSeries = sorted
    .map((item) => ({
      x: Date.parse(item[resolvedDate]),
      y: Number.isFinite(parseFloat(item[resolvedVal])) ? parseFloat(item[resolvedVal]) : null,
    }))
    .filter((p) => p.y !== null);

  if (!mainSeries.length) return null;

  const series = [
    {
      type: "area",
      name: "Value",
      data: mainSeries,
      color: AREA_GRADIENT,
      lineColor: LINE_COLOR,
      lineWidth: 1.5,
    },
  ];

  if (resolvedBench) {
    const benchSeries = sorted
      .map((item) => ({
        x: Date.parse(item[resolvedDate]),
        y: Number.isFinite(parseFloat(item[resolvedBench]))
          ? parseFloat(item[resolvedBench])
          : null,
      }))
      .filter((p) => p.y !== null);
    if (benchSeries.length) {
      series.push({
        type: "line",
        name: "Benchmark",
        data: benchSeries,
        color: BENCHMARK_LINE_COLOR,
        dashStyle: "ShortDash",
        lineWidth: 1.5,
        marker: { enabled: false },
      });
    }
  }

  return {
    chart: { type: "area", height: 48, margin: [2, 0, 2, 0], backgroundColor: "transparent" },
    credits: { enabled: false },
    title: { text: "" },
    legend: { enabled: false },
    tooltip: {
      enabled: true,
      useHTML: true,
      outside: true,
      backgroundColor: "#ffffff",
      borderColor: "#E2E8F0",
      borderRadius: 8,
      borderWidth: 1,
      shadow: false,
      padding: 0,
      formatter: function () {
        // Date + value formatting matches the Overview Time & Probability tooltip:
        // formatDateForWidget ("20 Aug, 2025") + formatPredictiveMetrics (days / % /
        // integer, keyed off the KPI title).
        const dateStr = Number.isFinite(this.x) ? formatDateForWidget(this.x) : "";
        const val = metricTitle
          ? formatPredictiveMetrics({ value: this.y, column: metricTitle })
          : Number.isInteger(this.y)
            ? this.y
            : Number(this.y).toFixed(1);
        // Label the main series with the metric title (matches Overview); keep the
        // benchmark line's own name so the two stay distinguishable.
        const label =
          this.series.name === "Value" ? metricTitle || this.series.name : this.series.name;
        return `
          <div style="font-family:'SF Pro Text',sans-serif;font-size:12px;color:#1A202C;padding:6px 10px;">
            <div style="color:#64748B;margin-bottom:2px;">${dateStr}</div>
            <div style="display:flex;align-items:center;gap:6px;font-weight:600;">
              <span style="width:8px;height:8px;border-radius:2px;background:${this.series.color?.stops ? LINE_COLOR : this.series.color};display:inline-block;"></span>
              <span>${label}: ${val}</span>
            </div>
          </div>`;
      },
    },
    xAxis: { type: "datetime", visible: false },
    yAxis: { visible: false, min: 0 },
    plotOptions: {
      area: { marker: { enabled: mainSeries.length === 1, radius: 2 } },
      series: {
        animation: false,
        states: { hover: { enabled: true, halo: { size: 4 } } },
        marker: { states: { hover: { enabled: true, radius: 3 } } },
      },
    },
    series,
  };
};

const sumByPhase = (data, valueKey, prevCurrentKey, phase) => {
  const sampleRow = data[0] || {};
  const resolvedPC = resolveKey(sampleRow, prevCurrentKey) || prevCurrentKey;
  const resolvedVal = resolveKey(sampleRow, valueKey) || valueKey;
  const phasesNormalized = String(phase).toLowerCase();
  const rows = data.filter((d) => String(d[resolvedPC]).toLowerCase() === phasesNormalized);
  if (!rows.length) return null;
  const total = rows.reduce((acc, r) => acc + (parseFloat(r[resolvedVal]) || 0), 0);
  return total;
};

const countRowsForPhase = (data, prevCurrentKey, phase) => {
  const sampleRow = data[0] || {};
  const resolvedPC = resolveKey(sampleRow, prevCurrentKey) || prevCurrentKey;
  const phasesNormalized = String(phase).toLowerCase();
  return data.filter((d) => String(d[resolvedPC]).toLowerCase() === phasesNormalized).length;
};

const latestValueFromTimeline = (data, valueKey, dateKey) => {
  if (!data?.length) return null;
  const sampleRow = data[0] || {};
  const resolvedDate = resolveKey(sampleRow, dateKey) || dateKey;
  const resolvedVal = resolveKey(sampleRow, valueKey) || valueKey;
  const sorted = [...data].sort((a, b) => new Date(a[resolvedDate]) - new Date(b[resolvedDate]));
  const last = sorted.at(-1);
  const val = parseFloat(last?.[resolvedVal]);
  return Number.isFinite(val) ? val : null;
};

export const parseKpi = ({
  data,
  valueKey,
  dateKey,
  prevCurrentKey = "prev_current",
  benchmarkKey,
  overallKey,
  format = "number", // "number" | "percent" | "decimal1"
  aggregation = "latest", // "latest" | "averageByPhase" | "sumByPhase"
}) => {
  if (!data?.length) {
    return { value: null, current: null, previous: null, benchmark: null };
  }

  let current = null;
  let previous = null;

  // overallKey takes precedence — read the aggregate from the first row that has it.
  // Falls through to the regular aggregation paths if overallKey isn't present.
  if (overallKey) {
    const sampleRow = data[0] || {};
    const resolvedOverall = resolveKey(sampleRow, overallKey);
    if (resolvedOverall) {
      const rowWithOverall = data.find((d) => {
        const v = parseFloat(d?.[resolvedOverall]);
        return Number.isFinite(v);
      });
      if (rowWithOverall) {
        current = parseFloat(rowWithOverall[resolvedOverall]);
      }
    }
  }

  if (aggregation === "sumByPhase" || aggregation === "averageByPhase") {
    const currentCount = countRowsForPhase(data, prevCurrentKey, "Current");
    const previousCount = countRowsForPhase(data, prevCurrentKey, "Previous");
    const currentSum = sumByPhase(data, valueKey, prevCurrentKey, "Current");
    const previousSum = sumByPhase(data, valueKey, prevCurrentKey, "Previous");
    if (aggregation === "averageByPhase") {
      if (current === null) current = currentCount ? currentSum / currentCount : null;
      previous = previousCount ? previousSum / previousCount : null;
    } else {
      if (current === null) current = currentSum;
      previous = previousSum;
    }
  } else {
    // "latest" — current = most recent reading on the timeline.
    if (current === null) current = latestValueFromTimeline(data, valueKey, dateKey);

    // previous = the "Previous"-phase row (matches the Overview *_last_month baseline and the
    // averageByPhase KPIs). Falling back to the oldest timeline point — the old behaviour — made
    // the delta disagree with Overview AND produced absurd jumps (e.g. 1 → 30 = 2900%) when the
    // earliest reading was tiny; the Previous phase is the true last-period value, so prev=0 now
    // correctly routes through computeMetricDelta's 100% cap.
    const prevCount = countRowsForPhase(data, prevCurrentKey, "Previous");
    const prevSum = prevCount ? sumByPhase(data, valueKey, prevCurrentKey, "Previous") : null;
    if (prevCount) {
      previous = prevSum / prevCount;
    } else {
      const sampleRow = data[0] || {};
      const resolvedDate = resolveKey(sampleRow, dateKey) || dateKey;
      const resolvedVal = resolveKey(sampleRow, valueKey) || valueKey;
      const sorted = [...data].sort(
        (a, b) => new Date(a[resolvedDate]) - new Date(b[resolvedDate])
      );
      const first = sorted[0];
      const firstVal = parseFloat(first?.[resolvedVal]);
      previous = Number.isFinite(firstVal) ? firstVal : null;
    }
  }

  let benchmark = null;
  if (benchmarkKey) {
    const sampleRow = data[0] || {};
    const resolvedBench = resolveKey(sampleRow, benchmarkKey) || benchmarkKey;
    const benchmarkRow = [...data]
      .reverse()
      .find((d) => Number.isFinite(parseFloat(d[resolvedBench])));
    if (benchmarkRow) benchmark = parseFloat(benchmarkRow[resolvedBench]);
  }

  const formatVal = (v) => {
    if (v === null || v === undefined || !Number.isFinite(v)) return "N/A";
    if (format === "percent") return `${(v * 100).toFixed(1)}%`;
    if (format === "decimal1") return v.toFixed(1);
    if (format === "decimal2") return v.toFixed(2);
    return Number.isInteger(v) ? v.toString() : Math.round(v).toString();
  };

  return {
    value: formatVal(current),
    valueRaw: current,
    previousRaw: previous,
    benchmark: formatVal(benchmark),
    benchmarkRaw: benchmark,
  };
};
