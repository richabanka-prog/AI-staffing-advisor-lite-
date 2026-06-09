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
import {
  TitleRow,
  Legend,
  LegendDot,
  LegendSquare,
  LegendItem,
  ChartHolder,
  EmptyMsg,
} from "./styles";

const TEAM_COLOR = "#E65100";
const OTHER_COLOR = "#525DC2";
// Quadrant markers — green top-left "Top performer", pink bottom-right
// "Needs improvement". Rendered in the bottom legend, not inside the plot.
const TOP_PERFORMER_COLOR = "#16A34A60";
const NEEDS_IMPROVEMENT_COLOR = "#DC262660";

// Fixed chart height (within ChartHolder's 300–360px band). Using a DEFINITE height instead of
// height:null breaks the measure-feedback loop: height:null made Highcharts size to the holder
// while the holder's `height:100%` was indefinite (content-driven flex column), so each render
// reflowed → holder grew → resize → render… until max-height:360px clamped it ("grows then stops").
const CHART_HEIGHT = 340;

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
    label: "Withdrawal rate vs Hires",
    xKey: "total_hires",
    yKey: "withdrawal_percent",
    xLabel: "Hires",
    yLabel: "Withdrawal rate",
    yFormat: "percent",
  },
};

// Robustly read the "selected team" flag. The BE key is "is_selected_team (Yes / No)" with a
// "Yes"/"No" string, but be defensive about casing/whitespace and the shorter `is_selected_team`
// alias / a boolean so the "You" (selected-team) point is never silently dropped into the
// "other recruiters" series.
const isSelectedTeamRow = (r) => {
  const raw = r?.["is_selected_team (Yes / No)"] ?? r?.is_selected_team;
  if (raw === true) return true;
  return (
    String(raw ?? "")
      .trim()
      .toLowerCase() === "yes"
  );
};

const buildOptions = ({ rows, preset, singleSeries, teamLabel, otherLabel }) => {
  if (!rows?.length) return null;
  const teamPoints = [];
  const otherPoints = [];
  rows.forEach((r) => {
    const x = parseFloat(r[preset.xKey]);
    const y = parseFloat(r[preset.yKey]);
    // Number.isFinite keeps legitimate 0 values (e.g. 0 hires) — only NaN/null are dropped.
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;
    const pt = { x, y, name: r.recruiter_name };
    if (!singleSeries && isSelectedTeamRow(r)) {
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
    if (preset.yFormat === "percent") return `${(this.value * 100).toFixed(1)}%`;
    return this.value;
  };

  // Round the x-axis tick labels (Time to fill days / Hires) to whole numbers — mirrors the
  // tooltip's `this.x.toFixed(0)`. Without this, non-integer Highcharts ticks (e.g. 37.85) render
  // with decimals while the tooltip shows the rounded value, an inconsistency.
  const xLabelFormatter = function () {
    return Math.round(this.value);
  };

  // Draw the two shaded quadrants (green top-left = "Top performer", pink
  // bottom-right = "Needs improvement") as SVG rects clipped to the plot area.
  // Highcharts plotBands span a full axis, so a true quadrant needs custom rects.
  // The text labels are intentionally NOT drawn inside the plot — they live in
  // the bottom legend instead (see TOP_PERFORMER_COLOR / NEEDS_IMPROVEMENT_COLOR).
  const drawQuadrants = function () {
    const chart = this;
    if (chart.__quadrants) chart.__quadrants.forEach((el) => el.destroy?.());
    const xAxis = chart.xAxis[0];
    const yAxis = chart.yAxis[0];
    const plotLeft = chart.plotLeft;
    const plotTop = chart.plotTop;
    const plotRight = plotLeft + chart.plotWidth;
    const plotBottom = plotTop + chart.plotHeight;
    const xMidPx = xAxis.toPixels(xMid);
    const yMidPx = yAxis.toPixels(yMid);
    const r = chart.renderer;
    const els = [];
    // Top-left quadrant — green.
    els.push(
      r
        .rect(plotLeft, plotTop, Math.max(0, xMidPx - plotLeft), Math.max(0, yMidPx - plotTop))
        .attr({ fill: "rgba(34, 197, 94, 0.06)", zIndex: 0 })
        .add()
    );
    // Bottom-right quadrant — pink.
    els.push(
      r
        .rect(xMidPx, yMidPx, Math.max(0, plotRight - xMidPx), Math.max(0, plotBottom - yMidPx))
        .attr({ fill: "rgba(248, 113, 113, 0.06)", zIndex: 0 })
        .add()
    );
    chart.__quadrants = els;
  };

  return {
    chart: {
      type: "scatter",
      // DEFINITE height (not null) — see CHART_HEIGHT note: avoids the holder/chart measure loop
      // that made the widget grow on every render.
      height: CHART_HEIGHT,
      zoomType: "xy",
      events: { render: drawQuadrants },
    },
    credits: { enabled: false },
    title: { text: "" },
    legend: { enabled: false },
    xAxis: {
      title: { text: preset.xLabel, style: { color: "#64748B", fontSize: "11px" } },
      gridLineColor: "#F1F5F9",
      gridLineWidth: 1,
      lineColor: "#E2E8F0",
      labels: { formatter: xLabelFormatter, style: { color: "#64748B", fontSize: "11px" } },
      plotLines: [{ color: "#CBD5E0", width: 1, value: xMid, dashStyle: "Dash", zIndex: 2 }],
    },
    yAxis: {
      title: { text: preset.yLabel, style: { color: "#64748B", fontSize: "11px" } },
      gridLineColor: "#F1F5F9",
      labels: { formatter: yLabelFormatter, style: { color: "#64748B", fontSize: "11px" } },
      plotLines: [{ color: "#CBD5E0", width: 1, value: yMid, dashStyle: "Dash", zIndex: 2 }],
    },
    tooltip: {
      useHTML: true,
      backgroundColor: "#ffffff",
      borderColor: "#E2E8F0",
      borderRadius: 8,
      borderWidth: 1,
      shadow: false,
      padding: 0,
      formatter: function () {
        const yDisplay =
          preset.yFormat === "percent" ? `${(this.y * 100).toFixed(1)}%` : this.y.toFixed(1);
        const xDisplay = this.x.toFixed(0);
        const color = this.series.color;
        const isSelf = this.point.isSelf || this.series.name === teamLabel;
        const selfSuffix = isSelf && teamLabel === "You" ? "(You)" : "";
        const name = `${this.point.name || "—"}${selfSuffix}`;
        return `
          <div style="font-family:'SF Pro Text',sans-serif;font-size:12px;color:#1A202C;padding:10px 12px;min-width:160px;">
            <div style="display:flex;align-items:center;gap:6px;font-weight:600;margin-bottom:8px;">
              <span style="width:10px;height:10px;border-radius:2px;background:${color};display:inline-block;"></span>
              <span>${name}</span>
            </div>
            <div style="display:flex;justify-content:space-between;gap:16px;color:#475569;margin-bottom:2px;">
              <span>${preset.yLabel}</span><span style="color:#1A202C;font-weight:600;">${yDisplay}</span>
            </div>
            <div style="display:flex;justify-content:space-between;gap:16px;color:#475569;">
              <span>${preset.xLabel}</span><span style="color:#1A202C;font-weight:600;">${xDisplay}</span>
            </div>
          </div>`;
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
          // "Recruiters" first (lower zIndex) and "You" last with a higher zIndex + a white-bordered,
          // slightly larger marker, so the team point is ALWAYS drawn ON TOP. Otherwise, when a "You"
          // recruiter shares exact coords with the cluster of zero-data recruiters (e.g. 90 / 0.01),
          // the later-drawn "Recruiters" series buried the "You" dot and it looked like it never rendered.
          { name: otherLabel, data: otherPoints, color: OTHER_COLOR, zIndex: 1 },
          {
            name: teamLabel,
            data: teamPoints,
            color: TEAM_COLOR,
            zIndex: 2,
            marker: {
              radius: 6,
              symbol: "circle",
              lineWidth: 1.5,
              lineColor: "#ffffff",
            },
          },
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
  teamLegendLabel = "You",
  otherLegendLabel = "Recruiters",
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
                      const m = managers.find((x) => (x.id || x.manager_id) === selectedManagerId);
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
        <LegendItem>
          <LegendSquare $color={TOP_PERFORMER_COLOR} /> Top performer
        </LegendItem>
        <LegendItem>
          <LegendSquare $color={NEEDS_IMPROVEMENT_COLOR} /> Needs improvement
        </LegendItem>
      </Legend>
    </SectionCard>
  );
};

export default RecruitersComparisonScatter;
