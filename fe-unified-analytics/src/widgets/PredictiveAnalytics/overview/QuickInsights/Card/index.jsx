import {
  CardContainer,
  CardHeader,
  IconChip,
  TextBlock,
  Heading,
  Description,
  Divider,
  MetricsRow,
  MetricsGroup,
  MetricItem,
  MetricValue,
  ChevronButton,
} from "./styles";

import Icon from "../../../../../components/common/Icon";
import { LandmarkIcon, JobOutlineIcon } from "../../../../../components/common/icons";
import LightTooltip from "../../../../../pages/PredictiveAnalytics/components/LightTooltip";
import {
  QuickWinIcon,
  RiskIcon,
  WithdrawalIcon,
  FunnelBottleneckIcon,
  FocusAreaIcon,
  RecruiterOverloadIcon,
} from "../icons";
import { INSIGHT_TAG_MAP } from "../../../../../pages/PredictiveAnalytics/constants";

const INSIGHT_TAG_ICON_MAP = {
  QuickWin: QuickWinIcon,
  Risk: RiskIcon,
  Withdrawal: WithdrawalIcon,
  FunnelBottleneck: FunnelBottleneckIcon,
  FocusArea: FocusAreaIcon,
  RecruiterOverload: RecruiterOverloadIcon,
};

const DEFAULT_TAG_STYLE = {
  bgColor: "#E8F5E9",
  color: "#D32F2F",
  iconSvg: "FocusArea",
};

const Card = ({ insight, onClick, cardWidth }) => {
  const tagKey = insight["Insight Group Value"] || "";
  const tagConfig = INSIGHT_TAG_MAP[tagKey] || DEFAULT_TAG_STYLE;
  const TagIconComponent = tagConfig.iconSvg ? INSIGHT_TAG_ICON_MAP[tagConfig.iconSvg] : null;

  const heading = insight["Heading"] || "";
  const description = insight["Description"] || "";

  const affectedClients = insight["Affected Clients"] ?? 0;
  const affectedJobs = insight["Affected Orders"] ?? 0;
  const affectedCostCenters = insight["Affected Cost Centers"] ?? 0;

  const redirectToDetailedInsightsWithTag = () => {
    onClick?.(insight);
  };

  return (
    <CardContainer $width={cardWidth} onClick={redirectToDetailedInsightsWithTag}>
      <CardHeader>
        <IconChip bgColor={tagConfig.bgColor}>
          {TagIconComponent ? (
            <TagIconComponent width={40} height={40} />
          ) : (
            <Icon name={tagConfig.icon} width={20} height={20} />
          )}
        </IconChip>
        <TextBlock>
          <Heading>{heading}</Heading>
          <Description>{description}</Description>
        </TextBlock>
      </CardHeader>

      <Divider />

      <MetricsRow>
        <MetricsGroup>
          <LightTooltip title="Cost centers affected" placement="top" arrow>
            <MetricItem>
              <LandmarkIcon width={16} height={16} />
              <MetricValue>{affectedCostCenters}</MetricValue>
            </MetricItem>
          </LightTooltip>
          <LightTooltip title="Clients affected" placement="top" arrow>
            <MetricItem>
              <Icon name="building" width={16} height={16} />
              <MetricValue>{affectedClients}</MetricValue>
            </MetricItem>
          </LightTooltip>
          <LightTooltip title="Orders affected" placement="top" arrow>
            <MetricItem>
              <JobOutlineIcon width={18} height={18} />
              <MetricValue>{affectedJobs}</MetricValue>
            </MetricItem>
          </LightTooltip>
        </MetricsGroup>
        <ChevronButton>
          <Icon name="arrow-right" width={24} height={24} style={{ color: "#525DC2" }} />
        </ChevronButton>
      </MetricsRow>
    </CardContainer>
  );
};

export default Card;
