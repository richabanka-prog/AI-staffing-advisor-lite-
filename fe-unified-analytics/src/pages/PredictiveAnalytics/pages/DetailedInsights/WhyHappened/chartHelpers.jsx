import { renderToStaticMarkup } from "react-dom/server";
import ChartTooltip from "../../../../../components/common/ChartTooltip";

// ── Low Pipeline Density: Scatter (pipeline_density vs TTF) ──

export const constructLowPipelineChart = (data) => {
  if (!data?.length) return null;
  const benchmarkLine = data[0]?.benchmark_pipeline_density;

  // Compute axis ranges
  const maxPipeline = Math.max(...data.map((d) => d.pipeline_density || 0));
  const xMax = Math.ceil(maxPipeline / 10) * 10 + 5;
  const maxTtf = Math.max(...data.map((d) => d.ttf || 0));
  const yMax = Math.ceil(maxTtf / 10) * 10 + 10;

  const series = [
    {
      name: "All orders",
      data: data
        .filter((d) => d["is_affected_order (Yes / No)"] !== "Yes")
        .map((d) => ({
          x: d.pipeline_density,
          y: Math.round(d.ttf),
          orderId: d.order_id,
          color: "#303F9F",
          marker: { radius: 5 },
        })),
      marker: { symbol: "circle" },
    },
    {
      name: "Low pipeline density (affected)",
      data: data
        .filter((d) => d["is_affected_order (Yes / No)"] === "Yes")
        .map((d) => ({
          x: d.pipeline_density,
          y: Math.round(d.ttf),
          orderId: d.order_id,
          color: "#FB5C5B",
          marker: { radius: 5 },
        })),
      marker: { symbol: "circle" },
    },
  ];

  return {
    chart: { type: "scatter", height: 300, backgroundColor: "transparent" },
    title: { text: "" },
    xAxis: {
      title: {
        text: "Pipeline density (candidates in funnel per open position)",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      min: 0,
      max: xMax,
      tickInterval: 10,
      labels: {
        formatter: function () {
          return `${this.value}d`;
        },
        style: { fontSize: "11px", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      gridLineWidth: 0,
      plotLines:
        benchmarkLine != null
          ? [
              {
                color: "#4CAF50",
                dashStyle: "ShortDash",
                value: benchmarkLine,
                width: 2,
                zIndex: 3,
                label: {
                  text: `Benchmark\n${benchmarkLine} candidates/ positions`,
                  align: "left",
                  x: 5,
                  verticalAlign: "top",
                  y: -5,
                  style: { fontSize: "11px", fontWeight: "500", color: "#4CAF50" },
                },
              },
            ]
          : [],
      plotBands:
        benchmarkLine != null
          ? [
              {
                from: 0,
                to: benchmarkLine,
                color: "rgba(251, 92, 91, 0.04)",
                label: {
                  text: "below benchmark",
                  align: "left",
                  x: 10,
                  verticalAlign: "top",
                  y: 15,
                  style: { fontSize: "11px", fontWeight: "400", color: "#FB5C5B" },
                },
              },
            ]
          : [],
    },
    yAxis: {
      title: {
        text: "Time to fill (days)",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
        rotation: 270,
      },
      min: 0,
      max: yMax,
      tickInterval: 10,
      labels: {
        formatter: function () {
          return `${this.value}d`;
        },
        style: { fontSize: "11px", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      gridLineColor: "rgba(0, 0, 0, 0.06)",
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={`Order: ${this.point.orderId}`}
            multiSeriesList={[
              { label: "Pipeline density", value: this.x },
              { label: "Time to fill", value: `${Math.round(this.y)}d` },
            ]}
          />
        );
      },
    },
    plotOptions: {
      scatter: {
        marker: { symbol: "circle", states: { hover: { enabled: true } } },
        states: { inactive: { enabled: false } },
        jitter: { x: 0.005 },
      },
    },
    series,
    legend: { enabled: false },
    credits: { enabled: false },
  };
};

export const LOW_PIPELINE_LEGENDS = [
  { label: "All orders", color: "#303F9F" },
  { label: "Low pipeline density (affected)", color: "#FB5C5B" },
  { label: "Benchmark pipeline density", color: "#4CAF50", type: "line" },
];

export const LOW_PIPELINE_STATS = (data) => {
  const totalOrders = data.length;
  const benchmarkLine = data[0]?.benchmark_pipeline_density || 0;
  const belowBenchmark = data.filter((d) => d["is_affected_order (Yes / No)"] === "Yes");
  const belowCount = belowBenchmark.length;
  const aboveBenchmark = data.filter((d) => d["is_affected_order (Yes / No)"] !== "Yes");
  const avgTtf = aboveBenchmark.length
    ? Math.round(aboveBenchmark.reduce((sum, d) => sum + (d.ttf || 0), 0) / aboveBenchmark.length)
    : 0;

  return [
    {
      label: "Total orders",
      value: totalOrders,
      subtext: "In scope for this client/ cost center",
    },
    {
      label: "Below benchmark",
      value: belowCount,
      subtext: `Open with pipeline density < ${benchmarkLine} benchmark`,
    },
    {
      label: "Avg ttf (stale)",
      value: `${avgTtf}d`,
      subtext: `vs. ${avgTtf}d avg for orders above benchmark`,
    },
  ];
};

// ── Stale Orders: Scatter (days_open vs TTF) ──

export const constructStaleOrdersChart = (data) => {
  if (!data?.length) return null;
  const staleThreshold = data[0]?.stale_threshold || 180;

  // Compute max days_open for x-axis range (round up to nearest 10d)
  const maxDaysOpen = Math.max(...data.map((d) => d.days_open || 0));
  const xMax = Math.ceil(maxDaysOpen / 10) * 10 + 5;

  // Compute max ttf for y-axis range (round up to nearest 10d)
  const maxTtf = Math.max(...data.map((d) => d.ttf || 0));
  const yMax = Math.ceil(maxTtf / 10) * 10 + 10;

  const series = [
    {
      name: "All orders",
      data: data
        .filter((d) => d["is_affected_order (Yes / No)"] !== "Yes")
        .map((d) => ({
          x: d.days_open,
          y: Math.round(d.ttf),
          orderId: d.order_id,
          color: "#303F9F",
          marker: { radius: 5 },
        })),
      marker: { symbol: "circle" },
    },
    {
      name: "Stale orders (affected)",
      data: data
        .filter((d) => d["is_affected_order (Yes / No)"] === "Yes")
        .map((d) => ({
          x: d.days_open,
          y: Math.round(d.ttf),
          orderId: d.order_id,
          color: "#FB5C5B",
          marker: { radius: 5 },
        })),
      marker: { symbol: "circle" },
    },
  ];

  return {
    chart: { type: "scatter", height: 300, backgroundColor: "transparent" },
    title: { text: "" },
    xAxis: {
      title: {
        text: "Days open",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      min: 0,
      max: xMax,
      tickInterval: 10,
      labels: {
        formatter: function () {
          return `${this.value}d`;
        },
        style: { fontSize: "11px", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      gridLineWidth: 0,
      plotLines: [
        {
          color: "#FB5C5B",
          dashStyle: "ShortDash",
          value: staleThreshold,
          width: 2,
          zIndex: 3,
          label: {
            text: "Stale threshold",
            align: "center",
            verticalAlign: "top",
            y: -5,
            style: { fontSize: "11px", fontWeight: "500", color: "#FB5C5B" },
          },
        },
      ],
    },
    yAxis: {
      title: {
        text: "Time to fill (days)",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
        rotation: 270,
      },
      min: 0,
      max: yMax,
      tickInterval: 10,
      labels: {
        formatter: function () {
          return `${this.value}d`;
        },
        style: { fontSize: "11px", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      gridLineColor: "rgba(0, 0, 0, 0.06)",
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={`Order: ${this.point.orderId}`}
            multiSeriesList={[
              { label: "Days open", value: `${this.x}d` },
              { label: "Time to fill", value: `${Math.round(this.y)}d` },
            ]}
          />
        );
      },
    },
    plotOptions: {
      scatter: {
        marker: { symbol: "circle", states: { hover: { enabled: true } } },
        states: { inactive: { enabled: false } },
      },
    },
    series,
    legend: { enabled: false },
    credits: { enabled: false },
  };
};

export const STALE_ORDERS_LEGENDS = [
  { label: "All orders", color: "#303F9F" },
  { label: "Stale orders (affected)", color: "#FB5C5B" },
];

export const STALE_ORDERS_STATS = (data) => {
  const totalOrders = data.length;
  const staleOrders = data.filter((d) => d["is_affected_order (Yes / No)"] === "Yes");
  const staleCount = staleOrders.length;
  const staleThreshold = data[0]?.stale_threshold || 180;
  const nonStaleOrders = data.filter((d) => d["is_affected_order (Yes / No)"] !== "Yes");
  const avgTtf = nonStaleOrders.length
    ? Math.round(nonStaleOrders.reduce((sum, d) => sum + (d.ttf || 0), 0) / nonStaleOrders.length)
    : 0;

  return [
    {
      label: "Total orders",
      value: totalOrders,
      subtext: "In scope for this client/ cost center",
    },
    {
      label: "Stale orders",
      value: staleCount,
      subtext: `Open beyond the ${staleThreshold}-day threshold`,
    },
    {
      label: "Avg ttf (stale)",
      value: `${avgTtf}d`,
      subtext: "vs. 2x'd avg for all other orders",
    },
  ];
};

// ── Low Salaries: Scatter (salary vs TTF) ──

export const constructLowSalaryChart = (data) => {
  if (!data?.length) return null;
  const benchmarkSalary = data[0]?.benchmark_salary;

  const series = [
    {
      name: "Affected orders",
      data: data
        .filter((d) => d["is_affected_order (Yes / No)"] === "Yes")
        .map((d) => ({
          x: d.salary,
          y: d.ttf,
          orderId: d["Order ID"],
          color: "#FB5C5B",
          marker: { radius: 6 },
        })),
      marker: { symbol: "circle" },
    },
    {
      name: "Other orders",
      data: data
        .filter((d) => d["is_affected_order (Yes / No)"] !== "Yes")
        .map((d) => ({
          x: d.salary,
          y: d.ttf,
          orderId: d["Order ID"],
          color: "#A0AEC0",
          marker: { radius: 6 },
        })),
      marker: { symbol: "circle" },
    },
  ];

  return {
    chart: { type: "scatter", height: 300, backgroundColor: "transparent" },
    title: { text: "" },
    xAxis: {
      title: {
        text: "Salary",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      plotLines:
        benchmarkSalary != null
          ? [{ color: "#7681E8", dashStyle: "ShortDash", value: benchmarkSalary, width: 2 }]
          : [],
    },
    yAxis: {
      title: {
        text: "Time to fill (days)",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={`Order: ${this.point.orderId}`}
            multiSeriesList={[
              { label: "Salary", value: this.x },
              { label: "Time to fill", value: `${Math.round(this.y)} days` },
            ]}
          />
        );
      },
    },
    plotOptions: {
      scatter: {
        marker: { symbol: "circle", states: { hover: { enabled: true } } },
        states: { inactive: { enabled: false } },
        jitter: { x: 0.005 },
      },
    },
    series,
    legend: { enabled: false },
    credits: { enabled: false },
  };
};

export const LOW_SALARY_LEGENDS = [
  { label: "Affected orders", color: "#FB5C5B" },
  { label: "Other orders", color: "#A0AEC0" },
  { label: "Benchmark salary", color: "#7681E8", type: "line" },
];

// ── Missing Salaries: Pie chart ──

export const constructMissingSalariesChart = (data) => {
  if (!data?.length) return null;
  const d = data[0];
  const chartData = [
    {
      name: "Salary specified",
      y: d.salary_specified_orders || 0,
      color: "#6E78D9",
    },
    {
      name: "No salary specified",
      y: d.missing_salary_orders || 0,
      color: "#82B2F9",
    },
  ];

  return {
    chart: { type: "pie", height: 300, backgroundColor: "transparent" },
    title: { text: "" },
    credits: { enabled: false },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={this.key}
            multiSeriesList={[
              { label: "Orders", value: this.y },
              { label: "Percentage", value: `${this.percentage?.toFixed(1)}%` },
            ]}
          />
        );
      },
    },
    plotOptions: {
      pie: {
        allowPointSelect: true,
        cursor: "pointer",
        dataLabels: {
          enabled: true,
          format: "<b>{point.name}</b>: {point.percentage:.1f}%",
          style: { fontSize: "12px", fontWeight: "400", color: "#3D4759" },
        },
        showInLegend: true,
      },
    },
    series: [{ name: "Orders", colorByPoint: true, data: chartData }],
    legend: {
      enabled: true,
      align: "center",
      verticalAlign: "bottom",
      itemStyle: { fontSize: "12px", fontWeight: "400", color: "#718096" },
    },
  };
};

export const MISSING_SALARIES_STATS = (data) => {
  if (!data?.length) return [];
  const d = data[0];
  return [
    { label: "Total orders", value: d.total_orders },
    {
      label: "Missing salary",
      value: `${d.missing_salary_orders} (${(d.missing_salary_pct * 100).toFixed(0)}%)`,
    },
    {
      label: "Salary specified",
      value: `${d.salary_specified_orders} (${(d.salary_specified_pct * 100).toFixed(0)}%)`,
    },
    ...(d.avg_ttf_missing_salary != null
      ? [
          {
            label: "Avg TTF (missing salary)",
            value: `${Math.round(d.avg_ttf_missing_salary)} days`,
          },
        ]
      : []),
    ...(d.avg_ttf_with_salary != null
      ? [{ label: "Avg TTF (with salary)", value: `${Math.round(d.avg_ttf_with_salary)} days` }]
      : []),
  ];
};

// ── Untouched Orders: Stacked bar (days_open ranges vs touched/untouched %) ──

export const constructUntouchedOrdersChart = (data) => {
  if (!data?.length) return null;

  const categories = data.map((d) => `${d.days_open_range} days`);
  const touchedData = data.map((d) => d.touched_orders_percent * 100);
  const untouchedData = data.map((d) => d.untouched_orders_percent * 100);

  return {
    chart: { type: "column", height: 300, backgroundColor: "transparent" },
    title: { text: "" },
    xAxis: {
      categories,
      title: {
        text: "Days open",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
    },
    yAxis: {
      min: 0,
      max: 100,
      title: {
        text: "Percentage (%)",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      labels: { format: "{value}%" },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      shared: true,
      formatter: function () {
        const items = this.points.map((p) => ({
          label: p.series.name,
          value: `${p.y?.toFixed(1)}%`,
        }));
        return renderToStaticMarkup(<ChartTooltip title={this.x} multiSeriesList={items} />);
      },
    },
    plotOptions: {
      column: {
        stacking: "normal",
        borderRadius: 4,
        borderWidth: 0,
      },
    },
    series: [
      {
        name: "Touched (candidates in process)",
        data: touchedData,
        color: "#6E78D9",
      },
      {
        name: "Untouched (no candidates)",
        data: untouchedData,
        color: "#A0AEC0",
      },
    ],
    legend: {
      enabled: true,
      align: "center",
      verticalAlign: "bottom",
      itemStyle: { fontSize: "12px", fontWeight: "400", color: "#718096" },
    },
    credits: { enabled: false },
  };
};

export const UNTOUCHED_ORDERS_LEGENDS = [
  { label: "Touched (candidates in process)", color: "#6E78D9" },
  { label: "Untouched (no candidates)", color: "#A0AEC0" },
];

// ══════════════════════════════════════════════════════════════
// Recruiter-specific chart constructors
// ══════════════════════════════════════════════════════════════

// ── Recruiter High Withdrawal: Bar chart (withdrawal rate ranges vs order count) ──

export const constructRecruiterHighWithdrawalChart = (data) => {
  if (!data?.length) return null;

  const benchmarkRate = data[0]?.benchmark_withdrawal ?? data[0]?.benchmark_withdrawal_rate;
  const currentOrderRate =
    data[0]?.current_order_withdrawal ?? data[0]?.current_order_withdrawal_rate;

  // Sort buckets numerically by the start of the range
  const sorted = [...data].sort((a, b) => {
    const aVal = parseInt(
      (a.withdrawal_bucket || a.withdrawal_rate_range || "0").split("-")[0],
      10
    );
    const bVal = parseInt(
      (b.withdrawal_bucket || b.withdrawal_rate_range || "0").split("-")[0],
      10
    );
    return aVal - bVal;
  });

  // Build column data points: x = bucket midpoint so bar spans full bucket
  const columnData = sorted.map((d) => {
    const bucket = d.withdrawal_bucket || d.withdrawal_rate_range || d.range || "0-10";
    const parts = String(bucket).split("-");
    const low = parseFloat(parts[0]) || 0;
    const high = parseFloat(parts[1]) || low + 10;
    const mid = (low + high) / 2;
    return { x: mid, y: d.order_count || d.count || 0, bucket, low, high };
  });

  // Bucket width from the data
  const bucketWidth = columnData.length > 0 ? columnData[0].high - columnData[0].low : 10;

  // x-axis ends at the last bucket's high end
  const xMax = Math.max(...columnData.map((d) => d.high));

  const benchmarkPct = benchmarkRate != null ? benchmarkRate * 100 : null;
  const currentOrderPct = currentOrderRate != null ? currentOrderRate * 100 : null;

  const plotLines = [];
  if (benchmarkPct != null) {
    plotLines.push({
      color: "#283593",
      dashStyle: "ShortDash",
      value: benchmarkPct,
      width: 2,
      zIndex: 5,
      label: {
        text: `benchmark withdrawal: ${Math.round(benchmarkPct)}%`,
        align: "left",
        x: 4,
        y: 15,
        style: { fontSize: "11px", fontWeight: "500", color: "#283593" },
      },
    });
  }
  if (currentOrderPct != null) {
    plotLines.push({
      color: "#FB5C5B",
      dashStyle: "ShortDash",
      value: currentOrderPct,
      width: 2,
      zIndex: 5,
      label: {
        text: `This order: ${Math.round(currentOrderPct)}%`,
        align: "left",
        x: 4,
        y: 15,
        style: { fontSize: "11px", fontWeight: "500", color: "#FB5C5B" },
      },
    });
  }

  const maxCount = Math.max(...columnData.map((d) => d.y));
  const yMax = Math.ceil((maxCount + 5) / 15) * 15;

  return {
    chart: { type: "column", height: 300, backgroundColor: "transparent" },
    title: { text: "" },
    xAxis: {
      type: "linear",
      min: columnData[0]?.low ?? 0,
      max: xMax,
      tickPositions: Array.from(
        { length: Math.floor(xMax / bucketWidth) + 1 },
        (_, i) => i * bucketWidth
      ).filter((v) => v > 0),
      title: {
        text: "Withdrawal rate (%)",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      labels: {
        style: { fontSize: "11px", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      gridLineWidth: 0,
      plotLines,
    },
    yAxis: {
      title: {
        text: "No. of orders",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
        rotation: 270,
      },
      min: 0,
      max: yMax,
      tickInterval: 15,
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      allowDecimals: false,
      gridLineColor: "rgba(0, 0, 0, 0.06)",
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        const bucket = this.point.bucket || "";
        return renderToStaticMarkup(
          <ChartTooltip
            title={`Orders: ${this.y}`}
            multiSeriesList={[{ label: "Withdrawals", value: `${bucket}%` }]}
          />
        );
      },
    },
    plotOptions: {
      column: {
        borderRadius: 4,
        borderWidth: 0,
        color: "#6E78D9",
        pointRange: bucketWidth,
        groupPadding: 0,
        pointPadding: 0.02,
      },
    },
    series: [
      {
        name: "No. of orders",
        data: columnData.map((d) => ({ x: d.x, y: d.y, bucket: d.bucket })),
        color: "#6E78D9",
      },
    ],
    legend: { enabled: false },
    credits: { enabled: false },
  };
};

export const RECRUITER_HIGH_WITHDRAWAL_LEGENDS = [
  { label: "No. of orders", color: "#6E78D9" },
  { label: "benchmark withdrawal", color: "#283593", type: "line" },
  { label: "Current order", color: "#FB5C5B", type: "line" },
];

// ── Recruiter Low Salary: Scatter (salary vs TTF, highlight current order) ──

export const constructRecruiterLowSalaryChart = (data) => {
  if (!data?.length) return null;
  const benchmarkSalary = data[0]?.benchmark_salary;

  const currentOrder = data.filter(
    (d) =>
      d["is_affected_order (Yes / No)"] === "Yes" ||
      d.is_current_order === true ||
      d.is_current_order === "Yes"
  );
  const otherOrders = data.filter(
    (d) =>
      d["is_affected_order (Yes / No)"] !== "Yes" &&
      d.is_current_order !== true &&
      d.is_current_order !== "Yes"
  );

  const series = [
    {
      name: "This order",
      data: currentOrder.map((d) => ({
        x: d.salary,
        y: d.ttf,
        orderId: d.order_id || d["Order ID"],
        color: "#FB5C5B",
        marker: { radius: 8 },
      })),
      marker: { symbol: "circle" },
    },
    {
      name: "Other orders",
      data: otherOrders.map((d) => ({
        x: d.salary,
        y: d.ttf,
        orderId: d.order_id || d["Order ID"],
        color: "#A0AEC0",
        marker: { radius: 6 },
      })),
      marker: { symbol: "circle" },
    },
  ];

  return {
    chart: { type: "scatter", height: 300, backgroundColor: "transparent" },
    title: { text: "" },
    xAxis: {
      title: {
        text: "Salary",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      plotLines:
        benchmarkSalary != null
          ? [{ color: "#7681E8", dashStyle: "ShortDash", value: benchmarkSalary, width: 2 }]
          : [],
    },
    yAxis: {
      title: {
        text: "Time to fill (days)",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={`Order: ${this.point.orderId}`}
            multiSeriesList={[
              { label: "Salary", value: this.x },
              { label: "Time to fill", value: `${Math.round(this.y)} days` },
            ]}
          />
        );
      },
    },
    plotOptions: {
      scatter: {
        marker: { symbol: "circle", states: { hover: { enabled: true } } },
        states: { inactive: { enabled: false } },
        jitter: { x: 0.005 },
      },
    },
    series,
    legend: { enabled: false },
    credits: { enabled: false },
  };
};

export const RECRUITER_LOW_SALARY_LEGENDS = [
  { label: "This order", color: "#FB5C5B" },
  { label: "Other orders", color: "#A0AEC0" },
  { label: "Benchmark salary", color: "#7681E8", type: "line" },
];

// ── Recruiter Low Pipeline: Scatter (pipeline density vs TTF, highlight current order) ──

export const constructRecruiterLowPipelineChart = (data) => {
  if (!data?.length) return null;
  const benchmarkPipeline = data[0]?.benchmark_pipeline_density;

  const currentOrder = data.filter(
    (d) => d.is_current_order === true || d.is_current_order === "Yes"
  );
  const otherOrders = data.filter(
    (d) => d.is_current_order !== true && d.is_current_order !== "Yes"
  );

  const series = [
    {
      name: "This order",
      data: currentOrder.map((d) => ({
        x: d.pipeline_density,
        y: d.ttf,
        orderId: d.order_id,
        color: "#FB5C5B",
        marker: { radius: 8 },
      })),
      marker: { symbol: "circle" },
    },
    {
      name: "Other orders",
      data: otherOrders.map((d) => ({
        x: d.pipeline_density,
        y: d.ttf,
        orderId: d.order_id,
        color: "#A0AEC0",
        marker: { radius: 6 },
      })),
      marker: { symbol: "circle" },
    },
  ];

  return {
    chart: { type: "scatter", height: 300, backgroundColor: "transparent" },
    title: { text: "" },
    xAxis: {
      title: {
        text: "Pipeline density (candidates/day)",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      plotLines:
        benchmarkPipeline != null
          ? [{ color: "#7681E8", dashStyle: "ShortDash", value: benchmarkPipeline, width: 2 }]
          : [],
    },
    yAxis: {
      title: {
        text: "Time to fill (days)",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={`Order: ${this.point.orderId}`}
            multiSeriesList={[
              { label: "Pipeline density", value: this.x?.toFixed(4) },
              { label: "Time to fill", value: `${Math.round(this.y)} days` },
            ]}
          />
        );
      },
    },
    plotOptions: {
      scatter: {
        marker: { symbol: "circle", states: { hover: { enabled: true } } },
        states: { inactive: { enabled: false } },
        jitter: { x: 0.005 },
      },
    },
    series,
    legend: { enabled: false },
    credits: { enabled: false },
  };
};

export const RECRUITER_LOW_PIPELINE_LEGENDS = [
  { label: "This order", color: "#FB5C5B" },
  { label: "Other orders", color: "#A0AEC0" },
  { label: "Benchmark pipeline density", color: "#7681E8", type: "line" },
];

// ── Recruiter Untouched Order: Scatter (candidates in funnel vs TTF) ──

export const constructRecruiterUntouchedOrderChart = (data) => {
  if (!data?.length) return null;
  const benchmarkCandidates = data[0]?.benchmark_candidates;

  const currentOrder = data.filter(
    (d) => d.is_current_order === true || d.is_current_order === "Yes"
  );
  const otherOrders = data.filter(
    (d) => d.is_current_order !== true && d.is_current_order !== "Yes"
  );

  const series = [
    {
      name: "This order",
      data: currentOrder.map((d) => ({
        x: d.candidates_in_funnel || d.total_candidates,
        y: d.ttf,
        orderId: d.order_id,
        color: "#FB5C5B",
        marker: { radius: 8 },
      })),
      marker: { symbol: "circle" },
    },
    {
      name: "Other orders",
      data: otherOrders.map((d) => ({
        x: d.candidates_in_funnel || d.total_candidates,
        y: d.ttf,
        orderId: d.order_id,
        color: "#A0AEC0",
        marker: { radius: 6 },
      })),
      marker: { symbol: "circle" },
    },
  ];

  return {
    chart: { type: "scatter", height: 300, backgroundColor: "transparent" },
    title: { text: "" },
    xAxis: {
      title: {
        text: "Total candidates in funnel",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      plotLines:
        benchmarkCandidates != null
          ? [{ color: "#7681E8", dashStyle: "ShortDash", value: benchmarkCandidates, width: 2 }]
          : [],
    },
    yAxis: {
      title: {
        text: "Time to fill (days)",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip
            title={`Order: ${this.point.orderId}`}
            multiSeriesList={[
              { label: "Candidates", value: this.x },
              { label: "Time to fill", value: `${Math.round(this.y)} days` },
            ]}
          />
        );
      },
    },
    plotOptions: {
      scatter: {
        marker: { symbol: "circle", states: { hover: { enabled: true } } },
        states: { inactive: { enabled: false } },
      },
    },
    series,
    legend: { enabled: false },
    credits: { enabled: false },
  };
};

export const RECRUITER_UNTOUCHED_ORDER_LEGENDS = [
  { label: "This order", color: "#FB5C5B" },
  { label: "Other orders", color: "#A0AEC0" },
  { label: "Benchmark candidates", color: "#7681E8", type: "line" },
];

// ── Recruiter High Withdrawal: Stats summary ──
export const RECRUITER_HIGH_WITHDRAWAL_STATS = (data) => {
  if (!data?.length) return [];
  const d = data[0];
  const benchmarkRate = d?.benchmark_withdrawal ?? d?.benchmark_withdrawal_rate;
  const currentRate = d?.current_order_withdrawal ?? d?.current_order_withdrawal_rate;
  const totalOrders = data.reduce((sum, row) => sum + (row.order_count || row.count || 0), 0);
  const stats = [
    {
      label: "Total orders",
      value: totalOrders,
      subtext: "In scope for this recruiter",
    },
  ];
  if (benchmarkRate != null) {
    stats.push({
      label: "Benchmark withdrawal",
      value: `${Math.round(benchmarkRate * 100)}%`,
      subtext: "Avg withdrawal rate",
    });
  }
  if (currentRate != null) {
    stats.push({
      label: "This order withdrawal",
      value: `${Math.round(currentRate * 100)}%`,
      subtext: "Current order rate",
    });
  }
  return stats;
};

// ── Recruiter Low Pipeline: Stats summary ──
export const RECRUITER_LOW_PIPELINE_STATS = (data) => {
  if (!data?.length) return [];
  const d = data[0];
  const stats = [];
  if (d?.benchmark_pipeline_density != null) {
    stats.push({
      label: "Benchmark pipeline density",
      value: d.benchmark_pipeline_density?.toFixed(2),
    });
  }
  if (d?.current_order_pipeline_density != null) {
    stats.push({
      label: "This order pipeline density",
      value: d.current_order_pipeline_density?.toFixed(2),
    });
  }
  return stats;
};

// ── Recruiter Untouched Order: Stats summary ──
export const RECRUITER_UNTOUCHED_ORDER_STATS = (data) => {
  if (!data?.length) return [];
  const d = data[0];
  const stats = [];
  if (d?.benchmark_candidates != null) {
    stats.push({ label: "Benchmark candidates", value: d.benchmark_candidates });
  }
  if (d?.candidates_in_funnel != null || d?.total_candidates != null) {
    stats.push({
      label: "Candidates in funnel",
      value: d.candidates_in_funnel || d.total_candidates,
    });
  }
  return stats;
};
