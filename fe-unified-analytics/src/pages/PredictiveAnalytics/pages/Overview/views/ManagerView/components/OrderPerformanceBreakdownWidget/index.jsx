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
  GradientLegend,
  AnalyticsLink,
  TitleRow,
} from "./styles";

// Two-segment indigo palette: not-high-risk vs high-risk.
const RISK_HIGH = "#5C6BC0";
const RISK_OTHER = "#C5CAE9";

const SEGMENT_HIGH = "High risk";
const SEGMENT_OTHER = "Other";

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
    display: "Job Category",
    placeholder: "Search job categories",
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

  // Seed the global filters with the default dimension AND metric on first render so the
  // initial API request includes both `breakdownBy` and `breakdownValueParam` (the BE
  // requires both; sending dimension alone returned a 400).
  useEffect(() => {
    if (!onFilterChange) return;
    if (!filters?.orderBreakdownDimension) {
      onFilterChange({ field: "orderBreakdownDimension", value: selectedDimension.key });
    }
    if (!filters?.orderBreakdownValue) {
      onFilterChange({ field: "orderBreakdownValue", value: selectedMetric.key });
    }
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

  const handleMetricChange = (option) => {
    setSelectedMetric(option);
    if (onFilterChange) {
      onFilterChange({ field: "orderBreakdownValue", value: option.key });
    }
  };

  const chartOptions = useMemo(() => {
    if (!rows.length) return null;

    const filtered = rows.filter((r) =>
      String(r.breakdown_value || "")
        .toLowerCase()
        .includes(searchText.toLowerCase())
    );
    if (!filtered.length) return null;

    // Sort by high-risk percentage DESCENDING so the highest-risk categories
    // (worst first) appear at the top of the rendered horizontal bar chart.
    const sorted = [...filtered].sort((a, b) => (b.high_risk_pct || 0) - (a.high_risk_pct || 0));

    const categories = sorted.map((r) => r.breakdown_value || "—");

    const highCounts = sorted.map((r) => Number(r.high_risk_count) || 0);
    const otherCounts = sorted.map((r) =>
      Math.max(0, (Number(r.job_count) || 0) - (Number(r.high_risk_count) || 0))
    );

    const series = [
      {
        name: SEGMENT_OTHER,
        data: otherCounts.map((c, i) => {
          const total = Number(sorted[i].job_count) || 0 || 1;
          return (c / total) * 100;
        }),
        color: RISK_OTHER,
        _counts: otherCounts,
      },
      {
        name: SEGMENT_HIGH,
        data: highCounts.map((c, i) => {
          const total = Number(sorted[i].job_count) || 0 || 1;
          return (c / total) * 100;
        }),
        color: RISK_HIGH,
        _counts: highCounts,
      },
    ];

    // Size the chart to fit every bar plus room for the bottom % axis, then let
    // the ChartContainer scroll vertically. Using a content-sized chart height
    // (instead of scrollablePlotArea) keeps the bottom axis labels from being
    // clipped/overlapping the footer when the chart is not scrolled.
    const PER_BAR = 36;
    const AXIS_AND_PADDING = 56;
    const chartHeight = Math.max(360, categories.length * PER_BAR + AXIS_AND_PADDING);

    return {
      chart: {
        type: "bar",
        height: chartHeight,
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
          style: { color: "#718096", fontSize: "11px", fontFamily: "San Francisco, sans-serif" },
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
          <Footer>
            <GradientLegend>Very Low Risk to High Risk Orders(%)</GradientLegend>
          </Footer>
        </>
      )}
    </WidgetContainer>
  );
};

export default OrderPerformanceBreakdownWidget;
