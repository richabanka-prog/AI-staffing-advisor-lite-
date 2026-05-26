import { useMemo, useState } from "react";

import Chart from "../../../../../../../../components/common/Chart";
import WidgetLoader from "../../../../../../../../components/common/WidgetLoader";
import {
  SectionCard,
  SectionHeader,
  SectionTitle,
  SectionSubtitle,
  HeaderControls,
} from "../../styles";
import UdsDropdown from "../../../../../../../../components/common/Dropdown";
import { TitleRow, Legend, LegendDot, LegendItem, ChartHolder, EmptyMsg } from "./styles";

const TEAM_COLOR = "#E65100";
const OTHER_COLOR = "#525DC2";

const AXIS_PRESETS = {
  fp_vs_ttf: {
    label: "Fill probability vs time to fill",
    xKey: "avg_time_to_fill",
    yKey: "fill_probability",
    xLabel: "Time to fill (days)",
    yLabel: "Fill probability",
    yFormat: "percent",
  },
  wd_vs_hires: {
    label: "Withdrawals vs Hires",
    xKey: "total_hires",
    yKey: "withdrawal_percent",
    xLabel: "Hires",
    yLabel: "Withdrawals",
    yFormat: "percent",
  },
};

const buildOptions = ({ rows, preset, singleSeries, teamLabel, otherLabel }) => {
  if (!rows?.length) return null;
  const teamPoints = [];
  const otherPoints = [];
  rows.forEach((r) => {
    const x = parseFloat(r[preset.xKey]);
    const y = parseFloat(r[preset.yKey]);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    const pt = { x, y, name: r.recruiter_name };
    if (
      !singleSeries &&
      (r["is_selected_team (Yes / No)"] === "Yes" || r.is_selected_team === "Yes")
    ) {
      teamPoints.push(pt);
    } else {
      otherPoints.push(pt);
    }
  });
  if (!teamPoints.length && !otherPoints.length) return null;

  const xs = [...teamPoints, ...otherPoints].map((p) => p.x);
  const ys = [...teamPoints, ...otherPoints].map((p) => p.y);
  const xMid = (Math.min(...xs) + Math.max(...xs)) / 2;
  const yMid = (Math.min(...ys) + Math.max(...ys)) / 2;

  const yLabelFormatter = function () {
    if (preset.yFormat === "percent") return `${Math.round(this.value * 100)}%`;
    return this.value;
  };

  return {
    chart: { type: "scatter", height: 360, zoomType: "xy" },
    credits: { enabled: false },
    title: { text: "" },
    legend: { enabled: false },
    xAxis: {
      title: { text: preset.xLabel, style: { color: "#64748B", fontSize: "11px" } },
      gridLineColor: "#F1F5F9",
      gridLineWidth: 1,
      lineColor: "#E2E8F0",
      labels: { style: { color: "#64748B", fontSize: "11px" } },
      plotLines: [{ color: "#CBD5E0", width: 1, value: xMid, dashStyle: "Dash", zIndex: 2 }],
      plotBands: [
        {
          from: 0,
          to: xMid,
          color: "rgba(34, 197, 94, 0.05)",
          label: {
            text: "Top performer",
            align: "left",
            verticalAlign: "top",
            x: 10,
            y: 20,
            style: { color: "#16A34A", fontSize: "11px", fontWeight: "500" },
          },
        },
        {
          from: xMid,
          to: Math.max(...xs, 1) * 1.05,
          color: "rgba(248, 113, 113, 0.05)",
          label: {
            text: "Needs improvement",
            align: "right",
            verticalAlign: "bottom",
            x: -10,
            y: -10,
            style: { color: "#DC2626", fontSize: "11px", fontWeight: "500" },
          },
        },
      ],
    },
    yAxis: {
      title: { text: preset.yLabel, style: { color: "#64748B", fontSize: "11px" } },
      gridLineColor: "#F1F5F9",
      labels: { formatter: yLabelFormatter, style: { color: "#64748B", fontSize: "11px" } },
      plotLines: [{ color: "#CBD5E0", width: 1, value: yMid, dashStyle: "Dash", zIndex: 2 }],
    },
    tooltip: {
      useHTML: true,
      formatter: function () {
        const yDisplay =
          preset.yFormat === "percent" ? `${(this.y * 100).toFixed(1)}%` : this.y.toFixed(1);
        return `<div style="font-family:SF Pro Text;font-size:12px;"><b>${this.point.name}</b><br/>${preset.xLabel}: ${this.x.toFixed(0)}<br/>${preset.yLabel}: ${yDisplay}</div>`;
      },
    },
    plotOptions: {
      scatter: {
        marker: { radius: 5, symbol: "circle" },
        states: { hover: { marker: { enabled: true, radius: 7 } } },
      },
    },
    series: singleSeries
      ? [{ name: otherLabel, data: otherPoints, color: OTHER_COLOR }]
      : [
          { name: teamLabel, data: teamPoints, color: TEAM_COLOR },
          { name: otherLabel, data: otherPoints, color: OTHER_COLOR },
        ],
  };
};

const RecruitersComparisonScatter = ({
  data,
  isLoading = false,
  title = "All recruiters comparison",
  subtitle = "See how your team's recruiters stack up against others in fill rate and time to fill.",
  presets = ["fp_vs_ttf"],
  showManagersDropdown = false,
  managers = [],
  selectedManagerId,
  onSelectManager,
  singleSeries = false,
  teamLegendLabel = "My team",
  otherLegendLabel = "Other recruiters",
}) => {
  const [presetKey, setPresetKey] = useState(presets[0]);
  const preset = AXIS_PRESETS[presetKey] || AXIS_PRESETS.fp_vs_ttf;

  const options = useMemo(
    () =>
      buildOptions({
        rows: data,
        preset,
        singleSeries,
        teamLabel: teamLegendLabel,
        otherLabel: otherLegendLabel,
      }),
    [data, preset, singleSeries, teamLegendLabel, otherLegendLabel]
  );

  return (
    <SectionCard>
      <SectionHeader>
        <TitleRow>
          <SectionTitle>{title}</SectionTitle>
          {presets.length > 1 ? (
            <UdsDropdown
              idKey="id"
              valueKey="label"
              options={presets.map((p) => ({ id: p, label: AXIS_PRESETS[p].label }))}
              selected={{ id: presetKey, label: AXIS_PRESETS[presetKey].label }}
              onChange={(opt) => setPresetKey(opt.id)}
            />
          ) : null}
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
                  name: m.name || m.manager_name || m.label || m.email || m.id || m.manager_id,
                })),
              ]}
              selected={
                selectedManagerId
                  ? (() => {
                      const m = managers.find(
                        (x) => (x.id || x.manager_id) === selectedManagerId
                      );
                      return {
                        id: selectedManagerId,
                        name:
                          m?.name || m?.manager_name || m?.label || m?.email || selectedManagerId,
                      };
                    })()
                  : null
              }
              onChange={(opt) => onSelectManager?.(opt.id || null)}
            />
          </HeaderControls>
        ) : null}
      </SectionHeader>
      <SectionSubtitle>{subtitle}</SectionSubtitle>
      {isLoading ? (
        <ChartHolder>
          <WidgetLoader style={{ flex: 1, minHeight: 300 }} />
        </ChartHolder>
      ) : options ? (
        <ChartHolder>
          <Chart options={options} />
        </ChartHolder>
      ) : (
        <EmptyMsg>No data available</EmptyMsg>
      )}
      <Legend>
        {!singleSeries && (
          <LegendItem>
            <LegendDot $color={TEAM_COLOR} /> {teamLegendLabel}
          </LegendItem>
        )}
        <LegendItem>
          <LegendDot $color={OTHER_COLOR} /> {otherLegendLabel}
        </LegendItem>
      </Legend>
    </SectionCard>
  );
};

export default RecruitersComparisonScatter;
