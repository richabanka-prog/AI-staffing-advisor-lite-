import React from "react";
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
} from "../shared/styles";
import InfoTooltip from "../shared/InfoTooltip";
import ChangeIndicator from "../shared/ChangeIndicator";
import { WorkOutlineIcon, FileUserIcon } from "../../../../../../../../../components/common/icons";
import { MetricsRow, MetricColumn, MetricHeading, MetricIcon, LabelText } from "./styles";

import { buildRecruitersTabUrl } from "../../../../../redirectHelpers";
import { SCROLL_TARGETS } from "../../../../../../Analytics/scrollTargets";

// Wrapper that recolors the SVG paths inside a TA Lead icon via CSS override.
// Original icons ship with hardcoded `fill` attrs; styled-component below overrides them.
import { ColoredIconWrapper } from "./styles";

const ActiveRecruitersIcon = () => (
  <ColoredIconWrapper $color="#C62828">
    <FileUserIcon width={18} height={18} />
  </ColoredIconWrapper>
);

const AvgOrdersIcon = () => (
  <ColoredIconWrapper $color="#388E3C">
    <WorkOutlineIcon width={18} height={18} />
  </ColoredIconWrapper>
);

const OverloadedIcon = () => (
  <ColoredIconWrapper $color="#D32F2F">
    <WorkOutlineIcon width={18} height={18} />
  </ColoredIconWrapper>
);

const PerformanceOverviewV3 = ({ data }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const handleRedirectToAnalytics = () => {
    navigate(
      buildRecruitersTabUrl({
        baseSearchParams: searchParams,
        highlight: SCROLL_TARGETS.OVERLOADED_RECRUITER_BY,
      })
    );
  };
  const row = data?.[0];

  if (!row) {
    return (
      <CardContainerBar $width={560}>
        <CardHeaderBar>
          <CardTitle>Performance overview</CardTitle>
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

  // TA Lead's predictive_analytics_overview response uses "Total Active Recruiters Latest" /
  // "Total Active Recruiters Last Month"; Manager's predictive_analytics_manager_overview response
  // uses "active_recruiters_latest" / "active_recruiters_last_month". Read either form.
  const activeRecruitersLatest =
    row.active_recruiters_latest ?? row["Total Active Recruiters Latest"];
  const activeRecruitersLastMonth =
    row.active_recruiters_last_month ?? row["Total Active Recruiters Last Month"];

  const metrics = [
    {
      key: "active_recruiters",
      label: "Active recruiters",
      icon: <ActiveRecruitersIcon />,
      value: activeRecruitersLatest,
      last: activeRecruitersLastMonth,
      diffType: "normal",
      tooltip: {
        title: "Active recruiters",
        body: "The number of recruiters who have at least one active assignment in the selected time frame",
      },
    },
    {
      key: "avg_orders_per_recruiter",
      label: "Avg orders per recruiter",
      icon: <AvgOrdersIcon />,
      // TA Lead's `predictive_analytics_overview` ships uppercase keys; Manager's
      // `predictive_analytics_manager_overview` ships lowercase. Read either form so
      // the last-month comparison renders for both personas.
      // TODO(BE): confirm the exact TA-Lead uppercase key names against the live response.
      value: row.avg_orders_per_recruiter_latest ?? row["Avg Orders Per Recruiter Latest"],
      last: row.avg_orders_per_recruiter_last_month ?? row["Avg Orders Per Recruiter Last Month"],
      diffType: "normal",
      tooltip: {
        title: "Avg orders per recruiter",
        body: "Avg number of orders handled by a recruiter in the selected time frame",
      },
    },
    {
      key: "overloaded_recruiters",
      label: "Overloaded recruiters",
      icon: <OverloadedIcon />,
      // TA Lead ships uppercase keys (lowercase missing) → last-month delta was
      // dropping out. Read either form. TODO(BE): confirm TA-Lead uppercase key names.
      value: row.overloaded_recruiters_latest ?? row["Total Overloaded Recruiters Latest"],
      last: row.overloaded_recruiters_last_month ?? row["Total Overloaded Recruiters Last Month"],
      diffType: "reverse",
      tooltip: {
        title: "Overloaded recruiters",
        body: "The number of recruiters whose bandwidth is Overloaded in the selected time frame",
      },
    },
  ];

  const formatValue = (value) => {
    if (value === null || value === undefined) return "0";
    if (typeof value === "number") {
      return Number.isInteger(value) ? value.toString() : value.toFixed(1);
    }
    return String(value);
  };

  return (
    <CardContainerBar $width={560}>
      <CardHeaderBar>
        <CardTitle>Performance overview</CardTitle>
        <ChevronButton onClick={handleRedirectToAnalytics}>
          <ChevronRightIcon />
        </ChevronButton>
      </CardHeaderBar>
      <CardBody>
        <MetricsRow>
          {metrics.map((m, idx) => (
            <React.Fragment key={m.key}>
              {idx > 0 && <SectionDivider />}
              <MetricColumn>
                <MetricHeading>
                  <MetricIcon>{m.icon}</MetricIcon>
                  <InfoTooltip title={m.tooltip.title} body={m.tooltip.body}>
                    <LabelText>{m.label}</LabelText>
                  </InfoTooltip>
                </MetricHeading>
                <MetricValue>{formatValue(m.value)}</MetricValue>
                <ChangeIndicator latest={m.value} last={m.last} diffType={m.diffType} />
              </MetricColumn>
            </React.Fragment>
          ))}
        </MetricsRow>
      </CardBody>
    </CardContainerBar>
  );
};

export default PerformanceOverviewV3;
