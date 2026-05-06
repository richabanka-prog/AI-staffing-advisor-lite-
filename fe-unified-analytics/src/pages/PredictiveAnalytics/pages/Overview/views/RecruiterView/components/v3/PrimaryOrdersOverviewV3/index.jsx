import React from "react";
import { ArrowRight } from "lucide-react";

import InfoTooltip from "../../../../ManagerView/components/v3/shared/InfoTooltip";
import { WorkOutlineIcon } from "../../../../../../../../../components/common/icons";
import { ColoredIconWrapper } from "../../../../ManagerView/components/v3/PerformanceOverviewV3/styles";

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
  "The total number of job openings that are currently open and active for the recruiter during the selected time period";
const PRIMARY_CATEGORY_TOOLTIP =
  "The total number of job openings that are currently open and active for the recruiter during the selected time period";

const handleClientClick = (client) => {
  console.log("redirect to analytics page", { filter: { client } });
};

const handleCategoryClick = (category) => {
  console.log("redirect to analytics page", { filter: { jobCategory: category } });
};

const handleBenchmarkAnalyticsClick = () => {
  console.log("redirect to analytics page", { source: "primary-overview-benchmark" });
};

const PrimaryOrdersOverviewV3 = ({ data }) => {
  const row = data?.[0];

  if (!row) return null;

  const primaryClient = row["Primary Client"];
  const primaryCategory = row["Primary Job Category"];
  // Order counts are not in the current API response — render only when present.
  const primaryClientOrders = row["Primary Client Orders"] ?? row["Primary Client Order Count"];
  const primaryCategoryOrders =
    row["Primary Job Category Orders"] ?? row["Primary Job Category Order Count"];

  return (
    <BarContainer>
      <Section>
        <IconWrap>
          <ColoredIconWrapper $color="#94A3B8">
            <WorkOutlineIcon width={16} height={16} />
          </ColoredIconWrapper>
        </IconWrap>
        <LabelGroup>
          <InfoTooltip title="Primary clients" body={PRIMARY_CLIENT_TOOLTIP}>
            <Label>Primary clients:</Label>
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
