import { renderToStaticMarkup } from "react-dom/server";
import ChartTooltip from "../../../../../components/common/ChartTooltip";
import { formatNumberThousandSeparatedWithoutCurrency } from "../../../../../utils/helpers";

// ── Low Pipeline Density: Scatter (pipeline_density vs TTF) ──

export const constructLowPipelineChart = (data) => {
  if (!data?.length) return null;
  const benchmarkLine = data[0]?.benchmark_pipeline_density;

  const series = [
    {
      name: "Affected orders",
      data: data
        .filter((d) => d["is_affected_order (Yes / No)"] === "Yes")
        .map((d) => ({
          x: d.pipeline_density,
          y: d.ttf,
          orderId: d.order_id,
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
        text: "Pipeline density",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      plotLines:
        benchmarkLine != null
          ? [{ color: "#7681E8", dashStyle: "ShortDash", value: benchmarkLine, width: 2 }]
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

export const LOW_PIPELINE_LEGENDS = [
  { label: "Affected orders", color: "#FB5C5B" },
  { label: "Other orders", color: "#A0AEC0" },
  { label: "Benchmark pipeline density", color: "#7681E8", type: "line" },
];

// ── Stale Orders: Scatter (days_open vs TTF) ──

export const constructStaleOrdersChart = (data) => {
  if (!data?.length) return null;
  const staleThreshold = data[0]?.stale_threshold || 180;

  const series = [
    {
      name: "Affected orders",
      data: data
        .filter((d) => d["is_affected_order (Yes / No)"] === "Yes")
        .map((d) => ({
          x: d.days_open,
          y: d.ttf,
          orderId: d.order_id,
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
          x: d.days_open,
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
        text: "Days open",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      tickLength: 0,
      plotLines: [{ color: "#FB5C5B", dashStyle: "ShortDash", value: staleThreshold, width: 2 }],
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
              { label: "Days open", value: this.x },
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

export const STALE_ORDERS_LEGENDS = [
  { label: "Affected orders", color: "#FB5C5B" },
  { label: "Other orders", color: "#A0AEC0" },
  { label: "Stale threshold", color: "#FB5C5B", type: "line" },
];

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

  const benchmarkRate = data[0]?.benchmark_withdrawal_rate;
  const currentOrderRate = data[0]?.current_order_withdrawal_rate;

  const categories = data.map((d) => d.withdrawal_rate_range || d.range);
  const orderCounts = data.map((d) => d.order_count || d.count || 0);

  return {
    chart: { type: "column", height: 300, backgroundColor: "transparent" },
    title: { text: "" },
    xAxis: {
      categories,
      title: {
        text: "Withdrawal rate range",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
    },
    yAxis: {
      title: {
        text: "Number of orders",
        style: { fontSize: "12px", fontWeight: "400", color: "#718096" },
      },
      lineColor: "rgba(0, 0, 0, 0.12)",
      lineWidth: 1,
      allowDecimals: false,
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "rgba(31, 31, 31, 0.9)",
      formatter: function () {
        return renderToStaticMarkup(
          <ChartTooltip title={this.x} multiSeriesList={[{ label: "Orders", value: this.y }]} />
        );
      },
    },
    plotOptions: {
      column: {
        borderRadius: 4,
        borderWidth: 0,
        color: "#6E78D9",
      },
    },
    series: [
      {
        name: "Orders",
        data: orderCounts,
        color: "#6E78D9",
      },
    ],
    legend: { enabled: false },
    credits: { enabled: false },
  };
};

export const RECRUITER_HIGH_WITHDRAWAL_LEGENDS = [
  { label: "Benchmark withdrawal rate", color: "#7681E8", type: "line" },
  { label: "This order withdrawal rate", color: "#FB5C5B", type: "line" },
];

// ── Recruiter Low Salary: Scatter (salary vs TTF, highlight current order) ──

export const constructRecruiterLowSalaryChart = (data) => {
  if (!data?.length) return null;
  const benchmarkSalary = data[0]?.benchmark_salary;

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
  const stats = [];
  if (d?.benchmark_withdrawal_rate != null) {
    stats.push({
      label: "Benchmark withdrawal rate",
      value: `${(d.benchmark_withdrawal_rate * 100).toFixed(0)}%`,
    });
  }
  if (d?.current_order_withdrawal_rate != null) {
    stats.push({
      label: "This order withdrawal rate",
      value: `${(d.current_order_withdrawal_rate * 100).toFixed(0)}%`,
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
