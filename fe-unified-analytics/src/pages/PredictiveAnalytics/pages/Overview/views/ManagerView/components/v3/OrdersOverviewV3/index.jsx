import React, { useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { Tooltip, tooltipClasses } from "@mui/material";
import { styled as muiStyled } from "@mui/material/styles";

import { CardContainer, CardHeader, CardTitle, ChevronButton, EmptyState } from "../shared/styles";
import InfoTooltip from "../shared/InfoTooltip";
import { Typography } from "@mui/material";

import { buildOrdersTabUrl } from "../../../../../redirectHelpers";
import { SCROLL_TARGETS } from "../../../../../../Analytics/scrollTargets";

import {
  Subtitle,
  BarTrack,
  BarSegment,
  BarLegend,
  LegendLabel,
  RiskScoreRow,
  RiskScoreLabel,
  RiskScoreValue,
  RiskBadge,
  TickStrip,
  Tick,
  StatusBlock,
  StatusLabel,
  StatusChip,
  ChipsRow,
  Chip,
} from "./styles";

const ORDER_PURPOSE_CHIPS = [
  // "all" is a sentinel — the apiBuilder omits `orderPurpose` when it sees "all" (unfiltered).
  { id: "all", label: "All", value: "all" },
  { id: "sourcing", label: "Sourcing", value: "sourcing" },
  { id: "hiring", label: "Hiring", value: "hiring" },
];

// Default chip selection when the user hasn't clicked one yet.
const DEFAULT_ORDER_PURPOSE = "hiring";

const RISK_ORDER = ["VERY_LOW_RISK", "LOW_RISK", "MEDIUM_RISK", "HIGH_RISK", "VERY_HIGH_RISK"];

const RISK_COLORS = {
  VERY_LOW_RISK: "#388E3C",
  LOW_RISK: "#C5E08C",
  MEDIUM_RISK: "#EAD485",
  HIGH_RISK: "#EF9A9A",
  VERY_HIGH_RISK: "#D32F2F",
};

const RISK_LABELS = {
  VERY_LOW_RISK: "Very low risk",
  LOW_RISK: "Low risk",
  MEDIUM_RISK: "Medium risk",
  HIGH_RISK: "High risk",
  VERY_HIGH_RISK: "Very high risk",
};

// BE may ship `risk_group_label` either as an enum ("VERY_LOW_RISK") or in
// display form ("Very low risk") depending on the widget. Normalize to enum
// form so RISK_COLORS / RISK_LABELS / RISK_ORDER lookups work.
const normalizeRiskKey = (raw) => {
  if (!raw) return null;
  if (RISK_COLORS[raw]) return raw; // already enum form
  const matched = Object.entries(RISK_LABELS).find(
    ([, label]) => label.toLowerCase() === String(raw).toLowerCase()
  );
  return matched ? matched[0] : null;
};

const SegmentTooltip = muiStyled(({ className, ...props }) => (
  <Tooltip {...props} arrow classes={{ popper: className }} placement="top" />
))(() => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: "#ffffff",
    color: "#1a202c",
    border: "1px solid #e2e8f0",
    borderRadius: "8px",
    padding: "12px 14px",
    fontSize: "12px",
    lineHeight: 1.6,
    fontFamily: '"San Francisco", sans-serif',
    boxShadow: "0 8px 24px rgba(15, 23, 42, 0.12)",
    minWidth: 200,
  },
  [`& .${tooltipClasses.arrow}`]: {
    color: "#ffffff",
    "&::before": {
      border: "1px solid #e2e8f0",
    },
  },
}));

const SegmentTooltipBody = ({ group }) => {
  const pct = ((group.risk_group_pct || 0) * 100).toFixed(0);
  const hasFillProb =
    group.avg_fill_probability !== null && group.avg_fill_probability !== undefined;
  const hasTtf = group.avg_time_to_fill !== null && group.avg_time_to_fill !== undefined;
  const hasDaysOpen = group.avg_job_age !== null && group.avg_job_age !== undefined;

  const fillProb = hasFillProb ? (group.avg_fill_probability * 100).toFixed(0) : null;
  const ttf = hasTtf ? Math.round(group.avg_time_to_fill) : null;
  const daysOpen = hasDaysOpen ? Math.round(group.avg_job_age) : null;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600 }}>
        <span
          style={{
            width: 10,
            height: 10,
            background: RISK_COLORS[group.risk_group_label],
            borderRadius: 2,
            display: "inline-block",
          }}
        />
        <span>
          {RISK_LABELS[group.risk_group_label]} - {group.risk_group_value}({pct}%)
        </span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <span style={{ color: "#64748b" }}>Time to fill</span>
        <span>{ttf !== null ? `${ttf}d` : "—"}</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <span style={{ color: "#64748b" }}>Fill probability</span>
        <span>{fillProb !== null ? `${fillProb}%` : "—"}</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
        <span style={{ color: "#64748b" }}>Avg. days open</span>
        <span>{daysOpen !== null ? `${daysOpen}d` : "—"}</span>
      </div>
    </div>
  );
};

// Backend ships bandwidth_status in lowercase ("overloaded"); chip color map is keyed by
// canonical capitalized form ("Overloaded") to mirror BandwidthChip from InsightsRecommendations.
const capitalizeBandwidth = (status) => {
  if (!status) return "";
  return status.charAt(0).toUpperCase() + status.slice(1).toLowerCase();
};

const OrdersOverviewV3 = ({
  data,
  title = "Orders overview",
  showStatus = false,
  filters,
  onFilterChange,
}) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Read raw local-filter key — the apiBuilder maps it to `orderPurpose` for the
  // payload, but the widget itself only sees the unmapped localFilters key. When the
  // user hasn't clicked a chip yet, default to "Hiring" (matches the builder default).
  const activeOrderPurpose = filters?.ordersOverviewOrderPurpose ?? DEFAULT_ORDER_PURPOSE;
  const handleChipClick = (chip) => {
    if (!onFilterChange) return;
    onFilterChange({ field: "ordersOverviewOrderPurpose", value: chip.value });
  };

  const handleRedirectToAnalytics = (riskEnum) => {
    navigate(
      buildOrdersTabUrl({
        baseSearchParams: searchParams,
        riskEnum,
        highlight: SCROLL_TARGETS.ORDERS_BREAKDOWN_TABLE,
      })
    );
  };
  const { groups, totalOrders, riskScore, bandwidthStatus } = useMemo(() => {
    if (!data?.length)
      return { groups: [], totalOrders: 0, riskScore: null, bandwidthStatus: null };

    // Normalize the risk label to enum form regardless of BE shape.
    const normalized = data.map((g) => ({
      ...g,
      risk_group_label: normalizeRiskKey(g.risk_group_label),
    }));

    const sorted = [...normalized].sort(
      (a, b) => RISK_ORDER.indexOf(a.risk_group_label) - RISK_ORDER.indexOf(b.risk_group_label)
    );
    // total_active_orders is repeated on every row — pick the max to be safe
    const total = sorted.reduce((acc, g) => Math.max(acc, Number(g.total_active_orders) || 0), 0);
    // risk_score is also same across rows — pick first non-null
    const score =
      sorted.find((g) => g.risk_score !== null && g.risk_score !== undefined)?.risk_score ?? null;
    // bandwidth_status is also repeated across rows — pick first non-null (Recruiter view only)
    const status =
      sorted.find((g) => g.bandwidth_status !== null && g.bandwidth_status !== undefined)
        ?.bandwidth_status ?? null;

    const sumPct = sorted.reduce((acc, g) => acc + (g.risk_group_pct || 0), 0);
    const groupsNorm = sorted.map((g) => ({
      ...g,
      _normalizedPct: sumPct > 0 ? (g.risk_group_pct || 0) / sumPct : 0,
      _hasPct: (g.risk_group_pct || 0) > 0,
    }));

    return { groups: groupsNorm, totalOrders: total, riskScore: score, bandwidthStatus: status };
  }, [data]);

  const chips = (
    <ChipsRow>
      {ORDER_PURPOSE_CHIPS.map((c) => (
        <Chip
          key={c.id}
          $active={activeOrderPurpose === c.value}
          onClick={() => handleChipClick(c)}
          type="button"
        >
          {c.label}
        </Chip>
      ))}
    </ChipsRow>
  );

  if (!groups.length) {
    return (
      <CardContainer>
        <CardHeader>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0 }}>
            <CardTitle>{title}</CardTitle>
            {chips}
          </div>
          <ChevronButton onClick={() => handleRedirectToAnalytics()}>
            <ChevronRightIcon />
          </ChevronButton>
        </CardHeader>
        <EmptyState>No data available</EmptyState>
      </CardContainer>
    );
  }

  const scoreOutOf10 = Math.round((riskScore || 0) * 10);

  return (
    <CardContainer>
      <CardHeader>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0 }}>
          <CardTitle>{title}</CardTitle>
          {chips}
        </div>
        <ChevronButton onClick={() => handleRedirectToAnalytics()}>
          <ChevronRightIcon />
        </ChevronButton>
      </CardHeader>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <Subtitle>Total Active Orders : {totalOrders}</Subtitle>

        <BarTrack>
          {groups.map((g) =>
            g._hasPct ? (
              <SegmentTooltip key={g.risk_group_label} title={<SegmentTooltipBody group={g} />}>
                <BarSegment
                  $color={RISK_COLORS[g.risk_group_label]}
                  $flex={g._normalizedPct}
                  onClick={() => handleRedirectToAnalytics(g.risk_group_label)}
                />
              </SegmentTooltip>
            ) : null
          )}
        </BarTrack>

        <TickStrip>
          {groups.map((g) =>
            g._hasPct ? <Tick key={g.risk_group_label} $flex={g._normalizedPct} /> : null
          )}
        </TickStrip>

        <BarLegend>
          <LegendLabel>Very Low Risk</LegendLabel>
          <LegendLabel>Very High Risk</LegendLabel>
        </BarLegend>
      </div>

      <RiskScoreRow>
        <RiskBadge>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="8" cy="8" r="7" stroke="#f59e0b" strokeWidth="1.5" />
            <path d="M8 4v4M8 11h.01" stroke="#f59e0b" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </RiskBadge>
        <InfoTooltip
          title="Risk score"
          body="Score indicating the difficulty in filling of a job order based on the predicted time to fill and fill probability"
          // footer="Derived from machine learning models combining historical performance, market data, and current order attributes."
        >
          <RiskScoreLabel>Risk Score</RiskScoreLabel>
        </InfoTooltip>
        <RiskScoreValue>{scoreOutOf10}</RiskScoreValue>
        {showStatus && bandwidthStatus && (
          <StatusBlock>
            <StatusLabel>Status</StatusLabel>
            <StatusChip $status={capitalizeBandwidth(bandwidthStatus)}>
              <Typography variant="body2Medium" component="span">
                {capitalizeBandwidth(bandwidthStatus)}
              </Typography>
            </StatusChip>
          </StatusBlock>
        )}
      </RiskScoreRow>
    </CardContainer>
  );
};

export default OrdersOverviewV3;
