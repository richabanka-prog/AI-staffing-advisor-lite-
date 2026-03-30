import React, { useMemo } from "react";
import { Box, Typography } from "@mui/material";

import Chart from "../../../../../components/common/Chart";
import WidgetLoader from "../../../../../components/common/WidgetLoader";
import EmptyStateWithSVG from "../../../components/EmptyStateWithSVG";

import { WHY_KEY_WIDGET_MAP, RECRUITER_WHY_KEY_WIDGET_MAP } from "../helpers";
import {
  constructLowPipelineChart,
  constructStaleOrdersChart,
  constructLowSalaryChart,
  constructMissingSalariesChart,
  constructUntouchedOrdersChart,
  LOW_PIPELINE_LEGENDS,
  LOW_PIPELINE_STATS,
  STALE_ORDERS_LEGENDS,
  STALE_ORDERS_STATS,
  LOW_SALARY_LEGENDS,
  MISSING_SALARIES_STATS,
  constructRecruiterHighWithdrawalChart,
  constructRecruiterLowSalaryChart,
  constructRecruiterLowPipelineChart,
  constructRecruiterUntouchedOrderChart,
  RECRUITER_HIGH_WITHDRAWAL_LEGENDS,
  RECRUITER_LOW_SALARY_LEGENDS,
  RECRUITER_LOW_PIPELINE_LEGENDS,
  RECRUITER_UNTOUCHED_ORDER_LEGENDS,
  RECRUITER_HIGH_WITHDRAWAL_STATS,
  RECRUITER_LOW_PIPELINE_STATS,
  RECRUITER_UNTOUCHED_ORDER_STATS,
} from "./chartHelpers";
import {
  PlotContainer,
  LegendsRow,
  LegendItem,
  LegendBullet,
  LegendDash,
  LegendLabel,
  StatsRow,
  StatItem,
  StatLabel,
  StatValue,
  StatSubtext,
} from "./styles";

// ── TA Lead / Manager chart titles & descriptions ──
const CHART_TITLE_MAP = {
  low_pipeline_density: "Pipeline density vs. time to fill",
  missing_salaries: "Orders with no salary specified",
  stale_orders: "Days open vs time to fill",
  low_salaries: "Salary vs. time to fill",
  untouched_orders: "Untouched orders by days open",
};

const CHART_DESCRIPTION_MAP = {
  low_pipeline_density:
    "Each dot is one order. Orders below the benchmark pipeline density in red - scope includes all orders for the client / cost center / recruiter.",
  missing_salaries: "Distribution of orders with and without salary specified.",
  stale_orders:
    "Each dot is one order. Stale orders (open beyond threshold) are flagged in red - scope includes all orders for this client/ cost center /recruiter.",
  low_salaries: "Orders plotted by salary and time to fill. Benchmark salary is highlighted.",
  untouched_orders:
    "Percentage of orders with zero candidates vs orders with candidates, by days open range.",
};

// ── Recruiter chart titles & descriptions ──
const RECRUITER_CHART_TITLE_MAP = {
  high_withdrawal: "Withdrawal rate across orders",
  low_salary: "Salary vs. time to fill",
  low_pipeline: "Pipeline density vs. time to fill",
  untouched_order: "Top candidates vs. time to fill",
};

const RECRUITER_CHART_DESCRIPTION_MAP = {
  high_withdrawal:
    "This chart compares the average withdrawal rate percentage with the current order.",
  low_salary:
    "The sourcing benchmark marks the benchmark salary. Orders below this line are flagged unfocused.",
  low_pipeline:
    "The sourcing benchmark marks the benchmark pipeline density level. Orders below this line are flagged unfocused.",
  untouched_order:
    "The sourcing benchmark marks the benchmark candidates. Orders are plotted by candidates in funnel vs time to fill.",
};

const WhyHappenedPlot = ({ whyKey, plotData, isLoading, personaType = "ta_lead" }) => {
  const isRecruiter = personaType === "recruiter";
  const widgetMap = isRecruiter ? RECRUITER_WHY_KEY_WIDGET_MAP : WHY_KEY_WIDGET_MAP;
  const hasPlot = !!widgetMap[whyKey];

  const chartOptions = useMemo(() => {
    if (!hasPlot || !plotData?.length) return null;

    if (isRecruiter) {
      switch (whyKey) {
        case "high_withdrawal":
          return constructRecruiterHighWithdrawalChart(plotData);
        case "low_salary":
          return constructRecruiterLowSalaryChart(plotData);
        case "low_pipeline":
          return constructRecruiterLowPipelineChart(plotData);
        case "untouched_order":
          return constructRecruiterUntouchedOrderChart(plotData);
        default:
          return null;
      }
    }

    switch (whyKey) {
      case "low_pipeline_density":
        return constructLowPipelineChart(plotData);
      case "stale_orders":
        return constructStaleOrdersChart(plotData);
      case "low_salaries":
        return constructLowSalaryChart(plotData);
      case "missing_salaries":
        return constructMissingSalariesChart(plotData);
      case "untouched_orders":
        return constructUntouchedOrdersChart(plotData);
      default:
        return null;
    }
  }, [whyKey, plotData, hasPlot, isRecruiter]);

  const legends = useMemo(() => {
    if (isRecruiter) {
      switch (whyKey) {
        case "high_withdrawal":
          return RECRUITER_HIGH_WITHDRAWAL_LEGENDS;
        case "low_salary":
          return RECRUITER_LOW_SALARY_LEGENDS;
        case "low_pipeline":
          return RECRUITER_LOW_PIPELINE_LEGENDS;
        case "untouched_order":
          return RECRUITER_UNTOUCHED_ORDER_LEGENDS;
        default:
          return null;
      }
    }
    switch (whyKey) {
      case "low_pipeline_density":
        return LOW_PIPELINE_LEGENDS;
      case "stale_orders":
        return STALE_ORDERS_LEGENDS;
      case "low_salaries":
        return LOW_SALARY_LEGENDS;
      default:
        return null;
    }
  }, [whyKey, isRecruiter]);

  const stats = useMemo(() => {
    if (isRecruiter) {
      switch (whyKey) {
        case "high_withdrawal":
          return plotData?.length ? RECRUITER_HIGH_WITHDRAWAL_STATS(plotData) : null;
        case "low_pipeline":
          return plotData?.length ? RECRUITER_LOW_PIPELINE_STATS(plotData) : null;
        case "untouched_order":
          return plotData?.length ? RECRUITER_UNTOUCHED_ORDER_STATS(plotData) : null;
        default:
          return null;
      }
    }
    if (whyKey === "low_pipeline_density" && plotData?.length) {
      return LOW_PIPELINE_STATS(plotData);
    }
    if (whyKey === "missing_salaries" && plotData?.length) {
      return MISSING_SALARIES_STATS(plotData);
    }
    if (whyKey === "stale_orders" && plotData?.length) {
      return STALE_ORDERS_STATS(plotData);
    }
    return null;
  }, [whyKey, plotData, isRecruiter]);

  const titleMap = isRecruiter ? RECRUITER_CHART_TITLE_MAP : CHART_TITLE_MAP;
  const descMap = isRecruiter ? RECRUITER_CHART_DESCRIPTION_MAP : CHART_DESCRIPTION_MAP;

  if (!hasPlot) return null;

  if (isLoading) {
    return (
      <PlotContainer>
        <Box
          sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: 200 }}
        >
          <WidgetLoader />
        </Box>
      </PlotContainer>
    );
  }

  return (
    <PlotContainer>
      <Typography sx={{ fontSize: "14px", fontWeight: 600, lineHeight: "20px", color: "#1A202C" }}>
        {titleMap[whyKey] || ""}
      </Typography>
      <Typography sx={{ fontSize: "13px", fontWeight: 400, lineHeight: "18px", color: "#718096" }}>
        {descMap[whyKey] || ""}
      </Typography>
      {chartOptions ? (
        <>
          <Chart options={chartOptions} />
          {legends && (
            <LegendsRow>
              {legends.map((legend) => (
                <LegendItem key={legend.label}>
                  {legend.type === "line" ? (
                    <LegendDash color={legend.color} />
                  ) : (
                    <LegendBullet color={legend.color} />
                  )}
                  <LegendLabel>{legend.label}</LegendLabel>
                </LegendItem>
              ))}
            </LegendsRow>
          )}
          {stats && stats.length > 0 && (
            <StatsRow>
              {stats.map((stat) => (
                <StatItem key={stat.label}>
                  <StatLabel>{stat.label}</StatLabel>
                  <StatValue>{stat.value}</StatValue>
                  {stat.subtext && <StatSubtext>{stat.subtext}</StatSubtext>}
                </StatItem>
              ))}
            </StatsRow>
          )}
        </>
      ) : (
        <EmptyStateWithSVG
          text="No data available"
          subtext="Chart data could not be loaded for this analysis."
        />
      )}
    </PlotContainer>
  );
};

export default WhyHappenedPlot;
