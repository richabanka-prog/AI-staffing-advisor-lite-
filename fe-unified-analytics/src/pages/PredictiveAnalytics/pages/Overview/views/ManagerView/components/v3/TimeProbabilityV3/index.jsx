import React, { useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import {
  CardContainerBar,
  CardHeaderBar,
  CardTitle,
  ChevronButton,
  CardBody,
  SectionDivider,
  EmptyState,
  MetricValue,
  ChangeRow,
  ChangeIcon,
} from "../shared/styles";
import InfoTooltip from "../shared/InfoTooltip";
import Chart from "../../../../../../../../../components/common/Chart";
import { parseTrendStatList } from "../../../../../../../../../widgets/PredictiveAnalytics/StatListWidgetPredAnalysis/TimeProbabilityWidget/trendHelpers";
import {
  MetricsRow,
  MetricColumn,
  MetricHeading,
  LabelText,
  TopRow,
  ChartWrapper,
  ValueBlock,
} from "./styles";

import { buildOrdersTabUrl } from "../../../../../redirectHelpers";
import { SCROLL_TARGETS } from "../../../../../../Analytics/scrollTargets";

const ArrowDown = ({ color }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path d="M5 8.5L1 3h8L5 8.5z" fill={color} />
  </svg>
);

const ArrowUp = ({ color }) => (
  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
    <path d="M5 1.5L9 7H1L5 1.5z" fill={color} />
  </svg>
);

const TIME_PROB_CONFIG = {
  useTrendData: true,
  parseFromPrevCurrent: true,
  prevCurrentKey: "Prev Current",
  dateKey: "Event Date",
  metrics: [
    {
      title: "Avg time to Fill",
      icon: "calendar-filled",
      key: "Average Time to Fill(in days)",
      type: "days",
      diffType: "reverse",
    },
    {
      title: "Fill probability",
      icon: "target",
      key: "Fill Probability",
      type: "percentage",
      diffType: "normal",
    },
  ],
};

const METRIC_TOOLTIPS = {
  "Avg time to Fill": {
    title: "Avg time to Fill",
    body: "Avg of the predicted number of days to get the next hire for the orders",
    // footer: "Sum of (Filled Date – Open Date) / Number of Filled Jobs",
  },
  "Fill probability": {
    title: "Fill probability",
    body: "The predicted probability of getting the next hire for the orders within the next 30 days",
    // footer: "Order model output based on historical trends, job attributes, and market data",
  },
};

const useTimeProbabilityRedirect = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  return () => {
    navigate(
      buildOrdersTabUrl({
        baseSearchParams: searchParams,
        highlight: SCROLL_TARGETS.BREAKDOWN_BY,
        // Preselect the Orders "Breakdown by" widget's metric to Fill probability.
        // Value must match the widget's metricOptions[].key (caret-escaped underscore).
        breakdownValue: "fill^_probability",
      })
    );
  };
};

const renderChange = (change) => {
  if (!change) return null;
  if (change.value === "N/A") return null;

  const isUpIcon = change.icon === "greenUp" || change.icon === "redUp";
  const isGood = change.icon === "greenUp" || change.icon === "greenDown";
  const color = isGood ? "#16a34a" : "#dc2626";
  const direction = isGood ? "good" : "bad";

  return (
    <ChangeRow $direction={direction}>
      <ChangeIcon>{isUpIcon ? <ArrowUp color={color} /> : <ArrowDown color={color} />}</ChangeIcon>
      <span>{change.value} from last month</span>
    </ChangeRow>
  );
};

const ORDER_PURPOSE_CHIPS = [
  // "all" is a sentinel — the apiBuilder omits `orderPurpose` when it sees "all" (unfiltered).
  { id: "all", label: "All", value: "all" },
  { id: "sourcing", label: "Sourcing", value: "sourcing" },
  { id: "hiring", label: "Hiring", value: "hiring" },
];

// Default chip selection when the user hasn't clicked one yet.
const DEFAULT_ORDER_PURPOSE = "hiring";

const ChipsRow = ({ activeValue, onSelect }) => (
  <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
    {ORDER_PURPOSE_CHIPS.map((c) => {
      const active = activeValue === c.value;
      return (
        <button
          key={c.id}
          type="button"
          onClick={() => onSelect(c)}
          style={{
            border: `1px solid ${active ? "#303F9F" : "#E2E8F0"}`,
            background: active ? "#E8EAF6" : "#ffffff",
            color: active ? "#303F9F" : "#475569",
            fontFamily: '"San Francisco", sans-serif',
            fontSize: 11,
            fontWeight: active ? 600 : 500,
            padding: "2px 10px",
            borderRadius: 999,
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          {c.label}
        </button>
      );
    })}
  </div>
);

const TimeProbabilityV3 = ({ data, filters, onFilterChange }) => {
  const handleRedirectToAnalytics = useTimeProbabilityRedirect();
  // Read raw local-filter key — the apiBuilder maps it to `orderPurpose` for the payload.
  // When the user hasn't clicked a chip yet, default to "Hiring" (matches the builder default).
  const activeOrderPurpose = filters?.timeProbabilityOrderPurpose ?? DEFAULT_ORDER_PURPOSE;
  const handleChipClick = (chip) => {
    if (!onFilterChange) return;
    onFilterChange({ field: "timeProbabilityOrderPurpose", value: chip.value });
  };
  const metrics = useMemo(() => {
    if (!data?.length) return [];
    const parsed = parseTrendStatList({ data, config: TIME_PROB_CONFIG });
    // Strip the bottom axis line on the v3 sparkline (don't touch the shared helper since TA Lead uses it)
    return parsed.map((m) =>
      m.chartOptions
        ? {
            ...m,
            chartOptions: {
              ...m.chartOptions,
              xAxis: {
                ...m.chartOptions.xAxis,
                lineWidth: 0,
                tickLength: 0,
                visible: false,
              },
            },
          }
        : m
    );
  }, [data]);

  if (!metrics.length) {
    return (
      <CardContainerBar>
        <CardHeaderBar>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0 }}>
            <CardTitle>Time & probability</CardTitle>
            <ChipsRow activeValue={activeOrderPurpose} onSelect={handleChipClick} />
          </div>
          <ChevronButton onClick={handleRedirectToAnalytics}>
            <ChevronRightIcon />
          </ChevronButton>
        </CardHeaderBar>
        <CardBody>
          <EmptyState>No data available</EmptyState>
        </CardBody>
      </CardContainerBar>
    );
  }

  return (
    <CardContainerBar>
      <CardHeaderBar>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1, minWidth: 0 }}>
          <CardTitle>Time & probability</CardTitle>
          <ChipsRow activeValue={activeOrderPurpose} onSelect={handleChipClick} />
        </div>
        <ChevronButton onClick={handleRedirectToAnalytics}>
          <ChevronRightIcon />
        </ChevronButton>
      </CardHeaderBar>
      <CardBody>
        <MetricsRow>
          {metrics.map((m, idx) => {
            const tooltip = METRIC_TOOLTIPS[m.title];
            return (
              <React.Fragment key={idx}>
                {idx > 0 && <SectionDivider />}
                <MetricColumn>
                  <TopRow>
                    <MetricHeading>
                      <InfoTooltip
                        title={tooltip?.title}
                        body={tooltip?.body}
                        // footer={tooltip?.footer}
                      >
                        <LabelText>{m.title}</LabelText>
                      </InfoTooltip>
                    </MetricHeading>
                    {m.chartOptions && (
                      <ChartWrapper>
                        <Chart options={m.chartOptions} />
                      </ChartWrapper>
                    )}
                  </TopRow>
                  <ValueBlock>
                    <MetricValue>{m.value}</MetricValue>
                    {renderChange(m.change)}
                  </ValueBlock>
                </MetricColumn>
              </React.Fragment>
            );
          })}
        </MetricsRow>
      </CardBody>
    </CardContainerBar>
  );
};

export default TimeProbabilityV3;
