import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { renderToStaticMarkup } from "react-dom/server";

import Chart from "../../../../../../../../components/common/Chart";
import Dropdown from "../../../../../../../../components/common/Dropdown";
import SearchBox from "../../../../../../../../components/common/SearchBox";
import EmptyStateWithSVG from "../../../../../../components/EmptyStateWithSVG";
import {
  buildOrdersTabUrl,
  buildOrdersTabUrlFromBreakdownSegment,
} from "../../../../redirectHelpers";

import {
  WidgetContainer,
  Header,
  HeaderLeft,
  HeaderRight,
  Title,
  Subtitle,
  Controls,
  ChartContainer,
  Footer,
  LegendSwatches,
  LegendSwatch,
  AnalyticsLink,
  TitleRow,
  AxisStrip,
  AxisTick,
} from "./styles";
import { Typography } from "@mui/material";

// Two-segment indigo palette: not-high-risk vs high-risk.
const RISK_HIGH = "#5C6BC0";
const RISK_OTHER = "#C5CAE9";
// 5-step indigo scale (light → dark) — risk legend swatches AND the TTF/fill-probability bucket
// segment colors (best→worst).
const LEGEND_COLORS = ["#E8EAF6", "#C5CAE9", "#9FA8DA", "#7986CB", "#5C6BC0"];

const SEGMENT_HIGH = "High risk";
const SEGMENT_OTHER = "Other";

// For TTF / Fill probability the BE returns rows BUCKETED by `breakdown_label` (multiple rows per
// breakdown_value, one per bucket). We render those as a stacked-percent bar segmented by bucket
// (job_count weighted) — same shape as the Risk plot, just with the metric's own buckets. Buckets
// are ordered best→worst and colored with the 5-step indigo scale (light→dark = best→worst) so the
// visual reads consistently with Risk. Unknown labels fall back to a neutral grey.
const BUCKET_ORDER_BY_METRIC = {
  ttf: ["1 Week", "2 Weeks", "1 Month", "2 Months", "More than 2 Months"],
  fillProbability: [
    "Extremely possible",
    "Highly possible",
    "Possible",
    "Slightly possible",
    "Doubtful",
  ],
};
const BUCKET_FALLBACK_COLOR = "#CBD5E0";

// Pin the category-label gutter so the chart's plot-area left edge is deterministic
// and the pinned axis strip below it can align its ticks under the gridlines.
const CHART_LEFT_GUTTER = 130;
const PER_BAR = 36;
const AXIS_AND_PADDING = 56;

// Evenly spaced tick values from 0..max in `steps` intervals (inclusive of both ends).
const buildTicks = (max, steps) =>
  Array.from({ length: steps + 1 }, (_, i) => Math.round((max / steps) * i));

// Dimension values are sent back to the API as `breakdownBy` so backend
// returns the array for the chosen breakdown.
const DIMENSION_OPTIONS = [
  {
    key: "client",
    display: "Client",
    placeholder: "Search clients",
  },
  {
    key: "category",
    display: "Order Category",
    placeholder: "Search order categories",
  },
  {
    key: "costCenter",
    display: "Cost Center",
    placeholder: "Search cost centers",
  },
];

// Metric options — Risk is the default, TTF and Fill Probability are
// alternative views of the same breakdown data.
const METRIC_OPTIONS = [
  { key: "risk", display: "Risk" },
  { key: "ttf", display: "Time to Fill" },
  { key: "fillProbability", display: "Fill Probability" },
];

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const OrderPerformanceBreakdownWidget = ({ data, filters, onFilterChange }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const handleOrderAnalyticsClick = () => {
    navigate(buildOrdersTabUrl({ baseSearchParams: searchParams }));
  };
  const handleSegmentClick = ({ category, riskLabel, dimensionKey }) => {
    navigate(
      buildOrdersTabUrlFromBreakdownSegment({
        baseSearchParams: searchParams,
        dimensionKey,
        category,
        riskLabel,
      })
    );
  };

  const [selectedDimension, setSelectedDimension] = useState(DIMENSION_OPTIONS[0]);
  const [selectedMetric, setSelectedMetric] = useState(METRIC_OPTIONS[0]);
  const [searchText, setSearchText] = useState("");

  // Seed the global filters with the default dimension AND metric on first render so the initial
  // API request includes both `breakdownBy` and `breakdownValueParam`. Both now drive the BE query
  // — switching the metric refetches with the chosen breakdownValueParam.
  useEffect(() => {
    if (!onFilterChange) return;
    const seed = [];
    if (!filters?.orderBreakdownDimension) {
      seed.push({ field: "orderBreakdownDimension", value: selectedDimension.key });
    }
    if (!filters?.orderBreakdownMetric) {
      seed.push({ field: "orderBreakdownMetric", value: selectedMetric.key });
    }
    if (seed.length) onFilterChange(seed.length === 1 ? seed[0] : seed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Backend returns a flat array; the dimension is selected via payload.
  const rows = useMemo(() => (Array.isArray(data) ? data : []), [data]);

  const handleDimensionChange = (option) => {
    setSelectedDimension(option);
    if (onFilterChange) {
      onFilterChange({ field: "orderBreakdownDimension", value: option.key });
    }
  };

  // Metric now drives the BE query (breakdownValueParam) so the returned data is scoped to the
  // chosen metric — push it to the filters to refetch.
  const handleMetricChange = (option) => {
    setSelectedMetric(option);
    if (onFilterChange) {
      onFilterChange({ field: "orderBreakdownMetric", value: option.key });
    }
  };

  // Builds the chart options for the active metric AND the descriptor for the pinned
  // axis strip ({ axisTicks, tickSuffix }) so both stay in sync. The metric switches
  // are entirely client-side — every metric is derived from the same response.
  const { chartOptions, axisTicks, tickSuffix, legend } = useMemo(() => {
    const empty = { chartOptions: null, axisTicks: [], tickSuffix: "", legend: null };
    if (!rows.length) return empty;

    const filtered = rows.filter((r) =>
      String(r.breakdown_value || "")
        .toLowerCase()
        .includes(searchText.toLowerCase())
    );
    if (!filtered.length) return empty;

    const metric = selectedMetric.key;

    // Sort worst-first so the most-at-risk / slowest / least-likely categories appear
    // at the top of the horizontal bar chart, per metric.
    const sortValue = (r) => {
      if (metric === "ttf") return Number(r.avg_ttf) || 0;
      if (metric === "fillProbability") return Number(r.avg_fill_probability) || 0;
      return Number(r.high_risk_pct) || 0;
    };
    // Risk + TTF: worst is the largest value (most high-risk %, longest time to fill).
    // Fill probability: worst is the SMALLEST value (least likely to fill) → ascending.
    const sorted = [...filtered].sort((a, b) =>
      metric === "fillProbability" ? sortValue(a) - sortValue(b) : sortValue(b) - sortValue(a)
    );

    const categories = sorted.map((r) => r.breakdown_value || "—");
    const chartHeight = Math.max(360, categories.length * PER_BAR + AXIS_AND_PADDING);

    // Shared chart shell — only series / yAxis / tooltip / stacking vary by metric.
    const baseChart = {
      chart: {
        type: "bar",
        height: chartHeight,
        backgroundColor: "transparent",
        marginLeft: CHART_LEFT_GUTTER,
        marginRight: 8,
      },
      credits: { enabled: false },
      title: { text: "" },
      xAxis: {
        type: "category",
        categories,
        gridLineWidth: 0,
        lineWidth: 0,
        labels: {
          style: { color: "#475569", fontSize: "12px", fontFamily: "San Francisco, sans-serif" },
          formatter: function () {
            const v = String(this.value || "");
            return v.length > 18 ? `${v.slice(0, 18)}…` : v;
          },
        },
      },
      legend: { enabled: false },
    };

    // yAxis with in-chart labels hidden (rendered in the pinned strip below) but
    // gridlines kept so they line up with the strip ticks.
    const makeYAxis = (max, interval) => ({
      title: { enabled: false },
      min: 0,
      max,
      tickInterval: interval,
      gridLineWidth: 1,
      gridLineColor: "#f1f5f9",
      lineWidth: 0,
      tickLength: 0,
      labels: { enabled: false },
    });

    // ── Risk: stacked-percent High risk vs Other ────────────────────────────────
    if (metric === "risk") {
      const highCounts = sorted.map((r) => Number(r.high_risk_count) || 0);
      const otherCounts = sorted.map((r) =>
        Math.max(0, (Number(r.job_count) || 0) - (Number(r.high_risk_count) || 0))
      );
      const toPct = (c, i) => {
        const total = Number(sorted[i].job_count) || 1;
        return (c / total) * 100;
      };
      const series = [
        {
          name: SEGMENT_OTHER,
          data: otherCounts.map(toPct),
          color: RISK_OTHER,
          _counts: otherCounts,
        },
        {
          name: SEGMENT_HIGH,
          data: highCounts.map(toPct),
          color: RISK_HIGH,
          _counts: highCounts,
        },
      ];

      return {
        axisTicks: buildTicks(100, 10),
        tickSuffix: "%",
        chartOptions: {
          ...baseChart,
          tooltip: {
            useHTML: true,
            backgroundColor: "#ffffff",
            borderColor: "#e2e8f0",
            borderRadius: 8,
            shadow: false,
            style: { color: "#1a202c" },
            formatter: function () {
              const pointIndex = this.point.index;
              const count = this.series.userOptions._counts?.[pointIndex] ?? 0;
              const pct = Math.round(this.y);
              const color = this.series.name === SEGMENT_HIGH ? RISK_HIGH : RISK_OTHER;
              return renderToStaticMarkup(
                <div
                  style={{
                    fontFamily: '"San Francisco", sans-serif',
                    fontSize: 12,
                    color: "#1a202c",
                    padding: "4px 2px",
                    minWidth: 180,
                  }}
                >
                  <div style={{ fontWeight: 600, marginBottom: 6 }}>{this.x}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        background: color,
                        borderRadius: 2,
                        display: "inline-block",
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ flex: 1 }}>{this.series.name} Orders</span>
                    <span style={{ fontWeight: 600 }}>
                      {count}({pct}%)
                    </span>
                  </div>
                </div>
              );
            },
          },
          yAxis: makeYAxis(100, 10),
          plotOptions: {
            series: {
              stacking: "percent",
              cursor: "pointer",
              pointPadding: 0,
              groupPadding: 0.15,
              borderWidth: 0,
            },
            bar: {
              pointWidth: 22,
              states: { inactive: { enabled: false }, hover: { brightness: -0.05 } },
              events: {
                click: function (e) {
                  handleSegmentClick({
                    category: e.point.category,
                    riskLabel: e.point.series.name,
                    dimensionKey: selectedDimension.key,
                  });
                },
              },
            },
          },
          series,
        },
      };
    }

    // ── TTF / Fill probability: stacked-percent by `breakdown_label` bucket ───────
    // The BE returns rows bucketed by breakdown_label (multiple per breakdown_value). Group by
    // breakdown_value, sum job_count per bucket, and render a stacked-percent bar segmented by the
    // metric's buckets (same shape as Risk). Buckets in canonical best→worst order; any label the
    // BE sends that isn't in the canonical list is appended so nothing is dropped.
    const canonicalBuckets = BUCKET_ORDER_BY_METRIC[metric] || [];
    const seenBuckets = [];
    const byValue = new Map();
    filtered.forEach((r) => {
      const value = r.breakdown_value || "—";
      const bucket = r.breakdown_label || "Unknown";
      if (!canonicalBuckets.includes(bucket) && !seenBuckets.includes(bucket)) {
        seenBuckets.push(bucket);
      }
      if (!byValue.has(value)) byValue.set(value, {});
      const counts = byValue.get(value);
      counts[bucket] = (counts[bucket] || 0) + (Number(r.job_count) || 0);
    });

    // Bucket list = canonical order first (only buckets actually present in the data), then any
    // extra labels the BE sent. Worst is LAST so the darkest indigo stacks at the end (matches
    // Risk's high-risk-darkest reading).
    const bucketPresent = (b) => [...byValue.values()].some((counts) => (counts[b] || 0) > 0);
    const buckets = [...canonicalBuckets.filter(bucketPresent), ...seenBuckets];
    if (!buckets.length) return empty;

    // Color each bucket from the 5-step indigo scale; with >5 buckets, clamp to the darkest.
    const bucketColor = (i) =>
      LEGEND_COLORS[Math.min(i, LEGEND_COLORS.length - 1)] || BUCKET_FALLBACK_COLOR;
    const totalFor = (counts) =>
      Object.values(counts).reduce((acc, c) => acc + (Number(c) || 0), 0) || 0;

    // Sort breakdown_values worst-first: by the share of orders in the WORST bucket (last in the
    // buckets array), descending — so the most-affected values appear at the top.
    const worstBucket = buckets[buckets.length - 1];
    const valueEntries = [...byValue.entries()].sort((a, b) => {
      const at = totalFor(a[1]) || 1;
      const bt = totalFor(b[1]) || 1;
      const aWorst = (a[1][worstBucket] || 0) / at;
      const bWorst = (b[1][worstBucket] || 0) / bt;
      return bWorst - aWorst;
    });

    const groupedCategories = valueEntries.map(([value]) => value);
    const groupedHeight = Math.max(360, groupedCategories.length * PER_BAR + AXIS_AND_PADDING);

    const series = buckets.map((bucket, i) => {
      const counts = valueEntries.map(([, c]) => Number(c[bucket]) || 0);
      const pcts = valueEntries.map(([, c], idx) => {
        const total = totalFor(c) || 1;
        return (counts[idx] / total) * 100;
      });
      return { name: bucket, data: pcts, color: bucketColor(i), _counts: counts };
    });

    return {
      axisTicks: buildTicks(100, 10),
      tickSuffix: "%",
      // Footer legend: one swatch per bucket, in render order (best→worst).
      legend: buckets.map((bucket, i) => ({ label: bucket, color: bucketColor(i) })),
      chartOptions: {
        ...baseChart,
        chart: { ...baseChart.chart, height: groupedHeight },
        xAxis: { ...baseChart.xAxis, categories: groupedCategories },
        tooltip: {
          useHTML: true,
          backgroundColor: "#ffffff",
          borderColor: "#e2e8f0",
          borderRadius: 8,
          shadow: false,
          style: { color: "#1a202c" },
          formatter: function () {
            const pointIndex = this.point.index;
            const count = this.series.userOptions._counts?.[pointIndex] ?? 0;
            const pct = Math.round(this.y);
            return renderToStaticMarkup(
              <div
                style={{
                  fontFamily: '"San Francisco", sans-serif',
                  fontSize: 12,
                  color: "#1a202c",
                  padding: "4px 2px",
                  minWidth: 200,
                }}
              >
                <div style={{ fontWeight: 600, marginBottom: 6 }}>{this.x}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      background: this.series.color,
                      borderRadius: 2,
                      display: "inline-block",
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ flex: 1 }}>{this.series.name} Orders</span>
                  <span style={{ fontWeight: 600 }}>
                    {count}({pct}%)
                  </span>
                </div>
              </div>
            );
          },
        },
        yAxis: makeYAxis(100, 10),
        plotOptions: {
          series: {
            stacking: "percent",
            cursor: "pointer",
            pointPadding: 0,
            groupPadding: 0.15,
            borderWidth: 0,
          },
          bar: {
            pointWidth: 22,
            states: { inactive: { enabled: false }, hover: { brightness: -0.05 } },
            events: {
              click: function (e) {
                // Seed only the dimension on click — the redirect helper maps risk labels only, so
                // TTF / fill-probability buckets don't carry a label filter (parity with prior).
                handleSegmentClick({
                  category: e.point.category,
                  riskLabel: undefined,
                  dimensionKey: selectedDimension.key,
                });
              },
            },
          },
        },
        series,
      },
    };
  }, [rows, searchText, selectedDimension, selectedMetric]);

  const isEmpty = !chartOptions || !rows.length;

  return (
    <WidgetContainer $isEmpty={isEmpty}>
      <Header>
        <HeaderLeft>
          <TitleRow>
            <Title>Order performance breakdown</Title>
            <Subtitle>A detailed overview of orders under risk</Subtitle>
          </TitleRow>
          <Controls>
            <SearchBox
              placeholder={selectedDimension.placeholder}
              value={searchText}
              autoFocus={false}
              onChange={setSearchText}
            />
            <Dropdown
              idKey="key"
              valueKey="display"
              options={DIMENSION_OPTIONS}
              selected={selectedDimension}
              onChange={handleDimensionChange}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
            />
            <Dropdown
              idKey="key"
              valueKey="display"
              options={METRIC_OPTIONS}
              selected={selectedMetric}
              onChange={handleMetricChange}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
            />
          </Controls>
        </HeaderLeft>
        <HeaderRight>
          <AnalyticsLink onClick={handleOrderAnalyticsClick}>
            Order analytics <ArrowRight size={14} strokeWidth={2} />
          </AnalyticsLink>
        </HeaderRight>
      </Header>

      {isEmpty ? (
        <EmptyStateWithSVG />
      ) : (
        <>
          <ChartContainer>
            <Chart options={chartOptions} />
          </ChartContainer>
          {/* Pinned axis scale — stays visible while the bars scroll. Follows the
              active metric (% for risk/fill-probability, days for TTF). */}
          <AxisStrip $gutter={CHART_LEFT_GUTTER}>
            {axisTicks.map((t) => (
              <AxisTick key={t}>
                {t}
                {tickSuffix}
              </AxisTick>
            ))}
          </AxisStrip>
          {selectedMetric.key === "risk" ? (
            <Footer>
              <Typography variant="body2Regular" color="text.darker">
                Very High Risk to Very Low Risk Orders
              </Typography>
              <LegendSwatches>
                {[...LEGEND_COLORS].reverse().map((c) => (
                  <LegendSwatch key={c} $color={c} />
                ))}
              </LegendSwatches>
            </Footer>
          ) : (
            !!legend?.length && (
              <Footer>
                <LegendSwatches>
                  {legend.map((item) => (
                    <span
                      key={item.label}
                      style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
                    >
                      <LegendSwatch $color={item.color} />
                      <Typography variant="body2Regular" color="text.darker">
                        {item.label}
                      </Typography>
                    </span>
                  ))}
                </LegendSwatches>
              </Footer>
            )
          )}
        </>
      )}
    </WidgetContainer>
  );
};

export default OrderPerformanceBreakdownWidget;
