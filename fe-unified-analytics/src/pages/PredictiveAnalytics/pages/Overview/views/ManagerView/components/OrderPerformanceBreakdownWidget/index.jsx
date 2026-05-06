import React, { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { renderToStaticMarkup } from "react-dom/server";

import Chart from "../../../../../../../../components/common/Chart";
import Dropdown from "../../../../../../../../components/common/Dropdown";
import SearchBox from "../../../../../../../../components/common/SearchBox";
import EmptyStateWithSVG from "../../../../../../components/EmptyStateWithSVG";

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
  GradientLegend,
  AnalyticsLink,
  TitleRow,
} from "./styles";

// Indigo/lavender palette per Figma — light to dark.
const RISK_COLORS = {
  "Very low risk": "#E8EAF6",
  "Low risk": "#C5CAE9",
  "Medium risk": "#9FA8DA",
  "High risk": "#7986CB",
  "Very high risk": "#5C6BC0",
};

const RISK_ORDER = ["Very low risk", "Low risk", "Medium risk", "High risk", "Very high risk"];

// Dimensions matching the original Manager order-breakdown widget.
const DIMENSION_OPTIONS = [
  {
    key: "by_job_category",
    display: "Job Category",
    rowField: "job_category",
    placeholder: "Search job categories",
  },
  {
    key: "by_client",
    display: "Client",
    rowField: "client",
    placeholder: "Search clients",
  },
  {
    key: "by_cost_center",
    display: "Cost Center",
    rowField: "cost_center",
    placeholder: "Search cost centers",
  },
];

// Single metric for now per Figma — Risk.
const METRIC_OPTIONS = [{ key: "risk", display: "Risk" }];

const CUSTOM_OPTIONS_CONTAINER_STYLE = {
  left: 0,
  right: "auto",
  maxHeight: "30vh",
};

const handleOrderAnalyticsClick = () => {
  console.log("redirect to analytics page", { source: "order-performance-breakdown" });
};

const handleSegmentClick = ({ category, riskLabel, dimensionKey }) => {
  console.log("redirect to analytics page with filter", {
    source: "order-performance-breakdown",
    dimension: dimensionKey,
    category,
    riskLabel,
  });
};

/**
 * Build mock per-risk bucket counts from each row's `high_risk_pct`.
 * Distributes the remaining job_count across the 5 risk buckets in a deterministic way:
 *   - high_risk_pct → split into Very High (60%) and High (40%) of the high count
 *   - remainder    → spread across Very Low / Low / Medium proportionally
 * Drops in immediately when BE provides per-bucket counts — just swap the bucket fill in.
 */
const buildBuckets = (row) => {
  const total = row.job_count || 0;
  if (!total) return RISK_ORDER.reduce((acc, k) => ({ ...acc, [k]: 0 }), {});
  const highPct = Math.max(0, Math.min(1, row.high_risk_pct || 0));
  const highCount = Math.round(total * highPct);
  const remaining = Math.max(0, total - highCount);
  return {
    "Very low risk": Math.round(remaining * 0.4),
    "Low risk": Math.round(remaining * 0.3),
    "Medium risk": Math.max(
      0,
      remaining - Math.round(remaining * 0.4) - Math.round(remaining * 0.3)
    ),
    "High risk": Math.round(highCount * 0.4),
    "Very high risk": highCount - Math.round(highCount * 0.4),
  };
};

const OrderPerformanceBreakdownWidget = ({ data }) => {
  const [selectedDimension, setSelectedDimension] = useState(DIMENSION_OPTIONS[0]);
  const [selectedMetric, setSelectedMetric] = useState(METRIC_OPTIONS[0]);
  const [searchText, setSearchText] = useState("");

  // Parse the API response. Same shape as the legacy widget — JSON-stringified `Order Breakdowns` map.
  const parsedBreakdowns = useMemo(() => {
    try {
      if (!data || !data.length) return null;
      const rawData = data[0]?.["Order Breakdowns"];
      if (!rawData) return null;
      return JSON.parse(rawData);
    } catch (error) {
      console.error("Error parsing breakdown data:", error);
      return null;
    }
  }, [data]);

  const rows = useMemo(() => {
    if (!parsedBreakdowns) return [];
    return parsedBreakdowns[selectedDimension.key] || [];
  }, [parsedBreakdowns, selectedDimension]);

  // Build chart options with mocked per-risk-bucket counts derived from each row.
  const chartOptions = useMemo(() => {
    if (!rows.length) return null;

    const filtered = rows.filter((r) =>
      String(r[selectedDimension.rowField] || "")
        .toLowerCase()
        .includes(searchText.toLowerCase())
    );
    if (!filtered.length) return null;

    // Sort by overall high-risk weight descending so the worst categories appear at the bottom
    // (Highcharts horizontal bars render bottom-up; reversing matches the Figma top-to-bottom order).
    const enriched = filtered
      .map((r) => ({ row: r, buckets: buildBuckets(r) }))
      .sort((a, b) => (a.row.high_risk_pct || 0) - (b.row.high_risk_pct || 0));

    const categories = enriched.map((e) => e.row[selectedDimension.rowField] || "—");

    const series = RISK_ORDER.map((label) => ({
      name: label,
      data: enriched.map(({ buckets }) => {
        const total = RISK_ORDER.reduce((sum, k) => sum + (buckets[k] || 0), 0);
        if (!total) return 0;
        return ((buckets[label] || 0) / total) * 100;
      }),
      color: RISK_COLORS[label],
      // Carry raw counts through to the tooltip
      _counts: enriched.map(({ buckets }) => buckets[label] || 0),
    }));

    return {
      chart: {
        type: "bar",
        height: 360,
        scrollablePlotArea: {
          minHeight: categories.length > 10 ? categories.length * 36 : 360,
          opacity: 1,
        },
        backgroundColor: "transparent",
      },
      credits: { enabled: false },
      title: { text: "" },
      tooltip: {
        useHTML: true,
        backgroundColor: "#ffffff",
        borderColor: "#e2e8f0",
        borderRadius: 8,
        shadow: false,
        style: { color: "#1a202c" },
        formatter: function () {
          const seriesIndex = this.series.index;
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
                minWidth: 180,
              }}
            >
              <div style={{ fontWeight: 600, marginBottom: 6 }}>{this.x}</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    background: RISK_COLORS[this.series.name],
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
      yAxis: {
        title: { enabled: false },
        min: 0,
        max: 100,
        gridLineWidth: 1,
        gridLineColor: "#f1f5f9",
        tickInterval: 10,
        labels: {
          style: { color: "#94a3b8", fontSize: "11px", fontFamily: "San Francisco, sans-serif" },
          formatter: function () {
            return `${this.value}%`;
          },
        },
      },
      legend: { enabled: false },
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
          states: {
            inactive: { enabled: false },
            hover: { brightness: -0.05 },
          },
          events: {
            click: function (e) {
              const category = e.point.category;
              handleSegmentClick({
                category,
                riskLabel: e.point.series.name,
                dimensionKey: selectedDimension.key,
              });
            },
          },
        },
      },
      series,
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
              onChange={(option) => setSelectedDimension(option)}
              customOptionsContainerStyle={CUSTOM_OPTIONS_CONTAINER_STYLE}
            />
            <Dropdown
              idKey="key"
              valueKey="display"
              options={METRIC_OPTIONS}
              selected={selectedMetric}
              onChange={(option) => setSelectedMetric(option)}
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
          <Footer>
            <GradientLegend>Very Low Risk to High Risk Orders(%)</GradientLegend>
          </Footer>
        </>
      )}
    </WidgetContainer>
  );
};

export default OrderPerformanceBreakdownWidget;
