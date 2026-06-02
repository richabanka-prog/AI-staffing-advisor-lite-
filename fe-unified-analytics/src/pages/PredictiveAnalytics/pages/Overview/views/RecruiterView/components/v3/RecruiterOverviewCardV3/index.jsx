import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { buildRecruitersTabUrl } from "../../../../../redirectHelpers";
import { SCROLL_TARGETS } from "../../../../../../Analytics/scrollTargets";

import {
  CardContainerBar,
  CardHeaderBar,
  CardTitle,
  ChevronButton,
  CardBody,
  SectionDivider,
  EmptyState,
  MetricValue,
} from "../../../../ManagerView/components/v3/shared/styles";
import InfoTooltip from "../../../../ManagerView/components/v3/shared/InfoTooltip";
import { ColoredIconWrapper } from "../../../../ManagerView/components/v3/PerformanceOverviewV3/styles";
import { WorkOutlineIcon } from "../../../../../../../../../components/common/icons";

import { MetricsRow, MetricColumn, MetricHeading, LabelText, Benchmark } from "./styles";

const ICON_COLOR = "#388E3C";

const TooltipBodyTotalHires =
  "The total number of candidates who accepted the offer and were moved to hired status.";
const TooltipBodyWithdrawalRate =
  "Total Candidates who dropped out of the hiring process before completion.";
const RecruiterOverviewCardV3 = ({ data }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const handleRedirectToAnalytics = () => {
    navigate(
      buildRecruitersTabUrl({
        baseSearchParams: searchParams,
        highlight: SCROLL_TARGETS.ACTIVE_RECRUITERS_COMPARISON,
      })
    );
  };
  const row = data?.[0];

  if (!row) {
    return (
      <CardContainerBar>
        <CardHeaderBar>
          <CardTitle>Recruiter Overview</CardTitle>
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

  const totalHires = row["Total Hires"];
  const companyAvgHires = row["Company Avg Hires"];
  const withdrawalRateRaw = row["Withdrawal Rate"];
  const companyWithdrawalRateRaw = row["Company Avg Withdrawal Rate"];

  const formatHires = (value) => {
    if (value === null || value === undefined) return "—";
    return Number.isInteger(value) ? value.toString() : Math.round(value).toString();
  };

  const formatPercent = (value) => {
    if (value === null || value === undefined) return "—";
    return `${(value * 100).toFixed(1)}%`;
  };

  const metrics = [
    {
      key: "total_hires",
      label: "Total Hires",
      icon: <WorkOutlineIcon width={16} height={16} />,
      value: formatHires(totalHires),
      benchmark: `Benchmark : ${formatHires(companyAvgHires)}`,
      tooltip: { title: "Total Hires", body: TooltipBodyTotalHires },
    },
    {
      key: "withdrawal_rate",
      label: "Withdrawal rate",
      icon: <WorkOutlineIcon width={16} height={16} />,
      value: formatPercent(withdrawalRateRaw),
      benchmark: `Benchmark : ${formatPercent(companyWithdrawalRateRaw)}`,
      tooltip: { title: "Withdrawal rate", body: TooltipBodyWithdrawalRate },
    },
  ];

  return (
    <CardContainerBar>
      <CardHeaderBar>
        <CardTitle>Recruiter Overview</CardTitle>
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
                  <ColoredIconWrapper $color={ICON_COLOR}>{m.icon}</ColoredIconWrapper>
                  <InfoTooltip title={m.tooltip.title} body={m.tooltip.body}>
                    <LabelText>{m.label}</LabelText>
                  </InfoTooltip>
                </MetricHeading>
                <MetricValue>{m.value}</MetricValue>
                <Benchmark>{m.benchmark}</Benchmark>
              </MetricColumn>
            </React.Fragment>
          ))}
        </MetricsRow>
      </CardBody>
    </CardContainerBar>
  );
};

export default RecruiterOverviewCardV3;
