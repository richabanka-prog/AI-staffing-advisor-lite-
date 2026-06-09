import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import InfoTooltip from "../../../../ManagerView/components/v3/shared/InfoTooltip";
import { WorkOutlineIcon } from "../../../../../../../../../components/common/icons";
import { ColoredIconWrapper } from "../../../../ManagerView/components/v3/PerformanceOverviewV3/styles";
import { buildOrdersTabUrl, buildRecruitersTabUrl } from "../../../../../redirectHelpers";
import { SCROLL_TARGETS } from "../../../../../../Analytics/scrollTargets";

import {
  BarContainer,
  Section,
  IconWrap,
  LabelGroup,
  Label,
  ValueLink,
  Suffix,
  AnalyticsLink,
} from "./styles";

const PRIMARY_CLIENT_TOOLTIP =
  "The client for whom this recruiter handles the highest number of orders.";
const PRIMARY_CATEGORY_TOOLTIP =
  "The order category in which this recruiter handles the highest number of orders.";
const PrimaryOrdersOverviewV3 = ({ data }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const handleClientClick = (client) => {
    navigate(
      buildOrdersTabUrl({
        baseSearchParams: searchParams,
        client,
        highlight: SCROLL_TARGETS.ORDERS_BREAKDOWN_TABLE,
      })
    );
  };
  const handleCategoryClick = (category) => {
    navigate(
      buildOrdersTabUrl({
        baseSearchParams: searchParams,
        jobCategory: category,
        highlight: SCROLL_TARGETS.ORDERS_BREAKDOWN_TABLE,
      })
    );
  };
  const handleBenchmarkAnalyticsClick = () => {
    navigate(
      buildRecruitersTabUrl({
        baseSearchParams: searchParams,
        highlight: SCROLL_TARGETS.YOUR_ORDERS_BY,
      })
    );
  };

  const row = data?.[0];

  if (!row) return null;

  const primaryClient = row["Primary Client"];
  const primaryCategory = row["Primary Job Category"];
  const primaryClientOrders =
    row.primary_client_orders ?? row["Primary Client Orders"] ?? row["Primary Client Order Count"];
  const primaryCategoryOrders =
    row.primary_job_category_orders ??
    row["Primary Job Category Orders"] ??
    row["Primary Job Category Order Count"];

  return (
    <BarContainer>
      <Section>
        <IconWrap>
          <ColoredIconWrapper $color="#94A3B8">
            <WorkOutlineIcon width={16} height={16} />
          </ColoredIconWrapper>
        </IconWrap>
        <LabelGroup>
          <InfoTooltip title="Primary client" body={PRIMARY_CLIENT_TOOLTIP}>
            <Label>Primary client:</Label>
          </InfoTooltip>
          {primaryClient ? (
            <ValueLink onClick={() => handleClientClick(primaryClient)}>{primaryClient}</ValueLink>
          ) : (
            <ValueLink as="span">—</ValueLink>
          )}
          {primaryClientOrders !== undefined && primaryClientOrders !== null && (
            <Suffix>({primaryClientOrders} orders)</Suffix>
          )}
        </LabelGroup>
      </Section>

      <Section>
        <IconWrap>
          <ColoredIconWrapper $color="#94A3B8">
            <WorkOutlineIcon width={16} height={16} />
          </ColoredIconWrapper>
        </IconWrap>
        <LabelGroup>
          <InfoTooltip title="Primary job category" body={PRIMARY_CATEGORY_TOOLTIP}>
            <Label>Primary order category:</Label>
          </InfoTooltip>
          {primaryCategory ? (
            <ValueLink onClick={() => handleCategoryClick(primaryCategory)}>
              {primaryCategory}
            </ValueLink>
          ) : (
            <ValueLink as="span">—</ValueLink>
          )}
          {primaryCategoryOrders !== undefined && primaryCategoryOrders !== null && (
            <Suffix>({primaryCategoryOrders} orders)</Suffix>
          )}
        </LabelGroup>
      </Section>

      <AnalyticsLink onClick={handleBenchmarkAnalyticsClick}>
        Benchmark analytics <ArrowRight size={14} strokeWidth={2} />
      </AnalyticsLink>
    </BarContainer>
  );
};

export default PrimaryOrdersOverviewV3;
