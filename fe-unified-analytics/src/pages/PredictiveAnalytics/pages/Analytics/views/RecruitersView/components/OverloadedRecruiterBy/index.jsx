import { useCallback, useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";

import Chart from "../../../../../../../../components/common/Chart";
import WidgetLoader from "../../../../../../../../components/common/WidgetLoader";
import UdsDropdown from "../../../../../../../../components/common/Dropdown";
import { SectionHeader, SectionTitle, HeaderControls } from "../../styles";

import {
  Card,
  TitleRow,
  Subtitle,
  SearchBox,
  SearchInput,
  Legend,
  LegendDot,
  LegendItem,
  EmptyMsg,
  ChartHolder,
  AxisStrip,
  AxisTick,
} from "./styles";

const DIMENSIONS = [
  { key: "client", label: "Client" },
  { key: "costCenter", label: "Cost Center" },
  { key: "orderCategory", label: "Order category" },
  { key: "region", label: "Region" },
];

const COLOR_OVERLOADED = "#3F51B5";
const COLOR_OTHER = "#90CAF9";

// Left gutter (category labels) — shared by the chart and the pinned axis strip so
// the strip's ticks line up with the plot area.
const CHART_LEFT_GUTTER = 120;
// Match the chart's native percent axis: a tick every 5%.
const AXIS_TICKS = Array.from({ length: 21 }, (_, i) => i * 5);

const buildOptions = ({ rows, onBarClick }) => {
  if (!rows?.length) return null;

  const categories = rows.map((r) => r.group_entity);

  return {
    // Content-sized height so every bar renders; the ChartHolder scrolls. The
    // percent axis is hidden here and rendered as a pinned strip below the chart
    // (AxisStrip) so it stays visible without scrolling to the bottom.
    chart: {
      type: "bar",
      height: Math.max(220, rows.length * 36 + 24),
      marginLeft: CHART_LEFT_GUTTER,
      marginRight: 8,
      marginBottom: 4,
      spacingBottom: 0,
    },
    credits: { enabled: false },
    title: { text: "" },
    legend: { enabled: false },
    xAxis: {
      categories,
      lineColor: "#E2E8F0",
      labels: {
        style: { color: "#475569", fontSize: "12px", fontFamily: "SF Pro Text" },
      },
    },
    yAxis: {
      min: 0,
      max: 100,
      tickInterval: 5,
      title: { text: "" },
      // Axis labels are rendered in the pinned strip below; hide the in-chart ones.
      // Gridlines stay (every 5%) so they line up with the pinned AxisStrip ticks.
      labels: { enabled: false },
      lineWidth: 0,
      tickLength: 0,
      gridLineColor: "#F1F5F9",
      stackLabels: { enabled: false },
    },
    tooltip: {
      shared: true,
      useHTML: true,
      formatter: function () {
        const total = this.points.reduce((a, p) => a + p.y, 0) || 1;
        const lines = this.points
          .map(
            (p) =>
              `<div style="display:flex;align-items:center;gap:6px;"><span style="width:8px;height:8px;background:${p.series.color};border-radius:2px;"></span><span>${p.series.name}: <b>${p.y}</b> (${Math.round((p.y / total) * 100)}%)</span></div>`
          )
          .join("");
        return `<div style="font-family:SF Pro Text;font-size:12px;"><div style="margin-bottom:4px;font-weight:600;">${this.x}</div>${lines}</div>`;
      },
    },
    plotOptions: {
      series: {
        stacking: "percent",
        borderWidth: 0,
        pointPadding: 0.1,
        groupPadding: 0.05,
        cursor: onBarClick ? "pointer" : undefined,
        point: {
          events: {
            click: function () {
              onBarClick?.(this.category);
            },
          },
        },
      },
    },
    series: [
      {
        name: "Overloaded recruiters",
        data: rows.map((r) => Number(r.overloaded_recruiters) || 0),
        color: COLOR_OVERLOADED,
      },
      {
        name: "Other recruiters",
        data: rows.map((r) => Number(r.other_recruiters) || 0),
        color: COLOR_OTHER,
      },
    ],
  };
};

const OverloadedRecruiterBy = ({ data, isLoading = false, onFilterChange, onBarClick }) => {
  const [dimension, setDimension] = useState(DIMENSIONS[0].key);
  const [search, setSearch] = useState("");

  useEffect(() => {
    onFilterChange?.({ field: "overLoadRecruiterBy", value: dimension });
  }, [dimension, onFilterChange]);

  const rows = useMemo(() => {
    if (!data?.length) return [];
    const term = search.trim().toLowerCase();
    return data.filter((r) => (term ? String(r.group_entity).toLowerCase().includes(term) : true));
  }, [data, search]);

  // A bar click forwards the active dimension + clicked entity so the parent can
  // redirect to the Recruiters sub-tab filtered to that dimension value.
  const handleBarClick = useCallback(
    (value) => {
      if (value === undefined || value === null) return;
      onBarClick?.({ dimension, value });
    },
    [dimension, onBarClick]
  );

  const options = useMemo(
    () => buildOptions({ rows, onBarClick: onBarClick ? handleBarClick : undefined }),
    [rows, onBarClick, handleBarClick]
  );

  const placeholder = DIMENSIONS.find((d) => d.key === dimension)?.label?.toLowerCase() || "value";

  return (
    <Card>
      <SectionHeader>
        <TitleRow>
          <SectionTitle>Overloaded recruiters by</SectionTitle>
          <UdsDropdown
            idKey="key"
            valueKey="label"
            options={DIMENSIONS}
            selected={DIMENSIONS.find((d) => d.key === dimension)}
            onChange={(opt) => setDimension(opt.key)}
          />
        </TitleRow>
        <HeaderControls>
          <SearchBox>
            <Search size={14} color="#94A3B8" />
            <SearchInput
              placeholder={`Search ${placeholder}`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </SearchBox>
        </HeaderControls>
      </SectionHeader>
      <Subtitle>A detailed overview of orders under risk</Subtitle>
      {isLoading ? (
        <ChartHolder>
          <WidgetLoader style={{ flex: 1, minHeight: 240 }} />
        </ChartHolder>
      ) : options ? (
        <>
          <ChartHolder>
            <Chart options={options} />
          </ChartHolder>
          {/* Pinned percent scale — stays visible while the bars scroll. */}
          <AxisStrip $gutter={CHART_LEFT_GUTTER}>
            {AXIS_TICKS.map((t) => (
              <AxisTick key={t}>{t}%</AxisTick>
            ))}
          </AxisStrip>
        </>
      ) : (
        <EmptyMsg>No data available</EmptyMsg>
      )}
      <Legend>
        <LegendItem>
          <LegendDot $color={COLOR_OVERLOADED} /> Overloaded recruiters
        </LegendItem>
        <LegendItem>
          <LegendDot $color={COLOR_OTHER} /> Other recruiters
        </LegendItem>
      </Legend>
    </Card>
  );
};

export default OverloadedRecruiterBy;
