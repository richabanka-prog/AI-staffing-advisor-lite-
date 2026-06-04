import { useMemo, useState } from "react";
import { Typography } from "@mui/material";

import Chart from "../../../../../../../../components/common/Chart";
import WidgetLoader from "../../../../../../../../components/common/WidgetLoader";
import UdsDropdown from "../../../../../../../../components/common/Dropdown";
import {
  SectionCard,
  SectionHeader,
  SectionTitle,
  SectionSubtitle,
  HeaderControls,
} from "../../styles";

import {
  TitleRow,
  StatsRow,
  StatBlock,
  StatLabel,
  StatValueShimmer,
  ChartHolder,
  EmptyMsg,
  Legend,
  LegendItem,
  LegendDot,
} from "./styles";

const METRICS = [
  { key: "recruiter_count", label: "Recruiter count", format: "int" },
  { key: "avg_fill_probability", label: "Avg fill probability", format: "percent" },
  { key: "avg_time_to_fill_days", label: "Avg time to fill", format: "days" },
];

// Canonical bandwidth keys aligned with what the BE actually returns.
const BANDWIDTHS = [
  { key: "overloaded", label: "Overloaded", color: "#DC2626", aliases: ["overload"] },
  { key: "stretched", label: "Stretched", color: "#F59E0B", aliases: [] },
  {
    key: "underutilized",
    label: "Underutilized",
    color: "#64748B",
    aliases: ["under-utilized", "under_utilized"],
  },
  { key: "optimal", label: "Optimal", color: "#16A34A", aliases: [] },
];

const normalizeBandwidth = (raw) => {
  if (!raw) return null;
  const lower = String(raw).toLowerCase().trim();
  const match = BANDWIDTHS.find((b) => b.key === lower || b.aliases.includes(lower));
  return match?.key || null;
};

const formatValue = (v, fmt) => {
  if (v === null || v === undefined) return "N/A";
  const n = parseFloat(v);
  if (!Number.isFinite(n)) return "N/A";
  if (fmt === "percent") return `${(n * 100).toFixed(1)}%`;
  if (fmt === "days") return `${Math.round(n)}d`;
  return Math.round(n).toString();
};

const buildOptions = ({ rowsByBandwidth, metric }) => {
  const hasAny = BANDWIDTHS.some((b) => rowsByBandwidth[b.key]);
  if (!hasAny) return null;

  const series = BANDWIDTHS.map((b) => {
    const row = rowsByBandwidth[b.key];
    const v = row ? parseFloat(row[metric.key]) : null;
    return { y: Number.isFinite(v) ? v : null, color: b.color };
  });

  return {
    chart: { type: "column", height: 280 },
    credits: { enabled: false },
    title: { text: "" },
    legend: { enabled: false },
    xAxis: {
      categories: BANDWIDTHS.map((b) => b.label),
      title: { text: "Bandwidth", style: { color: "#64748B", fontSize: "11px" } },
      lineColor: "#E2E8F0",
      labels: { style: { color: "#64748B", fontSize: "11px" } },
    },
    yAxis: {
      title: { text: metric.label, style: { color: "#64748B", fontSize: "11px" } },
      gridLineColor: "#F1F5F9",
      labels: {
        formatter: function () {
          return formatValue(this.value, metric.format);
        },
        style: { color: "#64748B", fontSize: "11px" },
      },
    },
    tooltip: {
      useHTML: true,
      formatter: function () {
        return `<div style="font-family:SF Pro Text;font-size:12px;"><b>${this.x}</b><br/>${metric.label}: ${formatValue(this.y, metric.format)}</div>`;
      },
    },
    plotOptions: {
      column: { borderRadius: 6, borderWidth: 0, pointWidth: 16 },
    },
    series: [
      {
        name: metric.label,
        data: series,
      },
    ],
  };
};

const RecruiterBandwidthDistribution = ({
  data,
  isLoading = false,
  subtitle = "A detailed overview of orders under risk",
  showManagersDropdown = false,
  managers = [],
  selectedManagerId,
  onSelectManager,
}) => {
  const [metricKey, setMetricKey] = useState(METRICS[0].key);
  const metric = METRICS.find((m) => m.key === metricKey) || METRICS[0];

  const rowsByBandwidth = useMemo(() => {
    const out = {};
    if (!Array.isArray(data)) return out;
    data.forEach((r) => {
      const key = normalizeBandwidth(r?.bandwidth);
      if (key && !out[key]) out[key] = r;
    });
    return out;
  }, [data]);

  const options = useMemo(
    () => buildOptions({ rowsByBandwidth, metric }),
    [rowsByBandwidth, metric]
  );

  const summary = useMemo(
    () =>
      BANDWIDTHS.map((b) => {
        const row = rowsByBandwidth[b.key];
        const raw = row ? row[metric.key] : null;
        return {
          key: b.key,
          label: b.label,
          value: row == null ? "N/A" : formatValue(raw, metric.format),
        };
      }),
    [rowsByBandwidth, metric]
  );

  return (
    <SectionCard>
      <SectionHeader>
        <TitleRow>
          <SectionTitle>Recruiter bandwidth distribution for</SectionTitle>
          <UdsDropdown
            idKey="key"
            valueKey="label"
            options={METRICS}
            selected={metric}
            onChange={(opt) => setMetricKey(opt.key)}
          />
        </TitleRow>
        {showManagersDropdown ? (
          <HeaderControls>
            <UdsDropdown
              idKey="id"
              valueKey="name"
              placeholder="All Managers"
              options={[
                { id: "", name: "All Managers" },
                ...managers.map((m) => ({
                  id: m.id || m.manager_id,
                  name: m.name || m.manager_name || m.email || m.id || m.manager_id,
                })),
              ]}
              selected={
                selectedManagerId
                  ? {
                      id: selectedManagerId,
                      name:
                        managers.find((m) => (m.id || m.manager_id) === selectedManagerId)?.name ||
                        managers.find((m) => (m.id || m.manager_id) === selectedManagerId)
                          ?.manager_name ||
                        selectedManagerId,
                    }
                  : null
              }
              onChange={(opt) => onSelectManager?.(opt.id || null)}
            />
          </HeaderControls>
        ) : null}
      </SectionHeader>
      <SectionSubtitle>{subtitle}</SectionSubtitle>
      <StatsRow>
        {summary.map((s) => (
          <StatBlock key={s.key}>
            <StatLabel>{s.label}</StatLabel>
            {isLoading ? (
              <StatValueShimmer />
            ) : (
              <Typography variant="subtitle2SemiBold" sx={{ color: "#3D4759" }}>
                {s.value}
              </Typography>
            )}
          </StatBlock>
        ))}
      </StatsRow>
      {isLoading ? (
        <ChartHolder>
          <WidgetLoader style={{ flex: 1, minHeight: 240 }} />
        </ChartHolder>
      ) : options ? (
        <ChartHolder>
          <Chart options={options} />
        </ChartHolder>
      ) : (
        <EmptyMsg>No data available</EmptyMsg>
      )}
      <Legend>
        {BANDWIDTHS.map((b) => (
          <LegendItem key={b.key}>
            <LegendDot $color={b.color} />
            {b.label}
          </LegendItem>
        ))}
      </Legend>
    </SectionCard>
  );
};

export default RecruiterBandwidthDistribution;
