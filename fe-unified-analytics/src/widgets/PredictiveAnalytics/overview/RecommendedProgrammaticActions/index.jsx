import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SparkleIcon from "./SparkleIcon";
import InfoTooltip from "../../../../pages/PredictiveAnalytics/pages/Overview/views/ManagerView/components/v3/shared/InfoTooltip";

import {
  RecommendedActionsContainer,
  HeaderSection,
  HeaderRow,
  HeaderTitle,
  AnalyticsLink,
  Subtitle,
  ContentSection,
  ActionCard,
  CardBody,
  CardTitleGroup,
  CardTitle,
  CardSubtitle,
  JobMeta,
  MetaText,
  MetaSeparator,
  MetricsRow,
  MetricItem,
  MetricLabel,
  MetricValue,
  CardFooter,
  GradientOverlay,
  FooterContent,
  ImpactLeft,
  ImpactIconWrapper,
  ImpactText,
  ImpactHighlight,
  ImpactDescription,
  ActionButton,
  TooltipShell,
} from "./styles";

const DUMMY_ACTIONS = [
  {
    id: 1,
    title: "Create a new job posting with Joveo (JAX)",
    orderName: "warehouse associate",
    clientName: "adecco-switzerland",
    impactPercentage: "15%",
    impactDescription: "increase in CPA per week",
    buttonLabel: "Post to programmatic",
  },
  {
    id: 2,
    title: "Change the strategy from lowest cost to faster applications",
    orderName: "senior warehouse operations associate for high volume fulfillment center",
    clientName: "randstad-enterprise",
    impactPercentage: "15%",
    impactDescription:
      "increase in qualified applications while maintaining the same weekly CPA target and improving delivery consistency across programmatic channels",
    buttonLabel: "Update your posting",
  },
  {
    id: 3,
    title: "Pause job posting",
    orderName: "warehouse associate",
    clientName: "international-workforce-management-group",
    impactPercentage: "15%",
    impactDescription: "reduce wasted spend per week",
    buttonLabel: "Update your posting",
  },
  {
    id: 4,
    title: "Reallocate job from indeed to joveo(JAX)",
    orderName: "warehouse associate",
    clientName: "manpower-group",
    impactPercentage: "15%",
    impactDescription: "increase in CPA per week",
    buttonLabel: "Update your posting",
  },
  {
    id: 5,
    title: "Change job description for better optimization",
    orderName: "warehouse associate",
    clientName: "swisslog-healthcare",
    impactPercentage: "15%",
    impactDescription:
      "increase in qualified applications while maintaining the same weekly CPA target and improving delivery consistency across programmatic channels",
    buttonLabel: "Update your posting",
  },
  {
    id: 6,
    title: "Select an expansion option to optimize the cadence cycle",
    orderName: "warehouse associate",
    clientName: "global-talent-solutions",
    impactPercentage: "15%",
    impactDescription: "increase in CPA per week",
    buttonLabel: "Update your posting",
  },
];

const DUMMY_METRICS = [
  { label: "Budget", value: "$2,344" },
  { label: "CPA Goal", value: "32" },
  { label: "Time to Fill", value: "25 days" },
];

const TruncatedWithTooltip = ({ text, children, position = "top" }) => {
  const ref = useRef(null);
  const [isTruncated, setIsTruncated] = useState(false);

  useEffect(() => {
    const measure = () => {
      const node = ref.current;
      if (!node) return;
      setIsTruncated(node.scrollWidth > node.clientWidth);
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [text]);

  const content = children(ref);
  if (!isTruncated) return content;

  return (
    <TooltipShell>
      <InfoTooltip body={text} placement={position}>
        {content}
      </InfoTooltip>
    </TooltipShell>
  );
};

// eslint-disable-next-line no-unused-vars
const RecommendedActionsWidget = ({ data, config, filters, onFilterChange }) => {
  const navigate = useNavigate();

  const handleProgrammaticAnalyticsClick = () => {
    navigate("/programmatic");
  };

  return (
    <RecommendedActionsContainer>
      <HeaderSection>
        <HeaderRow>
          <HeaderTitle>Recommended programmatic actions</HeaderTitle>
          <AnalyticsLink onClick={handleProgrammaticAnalyticsClick}>
            Programmatic analytics <ArrowRight size={16} strokeWidth={2} />
          </AnalyticsLink>
        </HeaderRow>
        <Subtitle>Your changes will auto sync to programmatic</Subtitle>
      </HeaderSection>

      <ContentSection>
        {DUMMY_ACTIONS.map((action) => (
          <ActionCard key={action.id}>
            <CardBody>
              <CardTitleGroup>
                <CardTitle>{action.title}</CardTitle>
                <CardSubtitle>
                  <JobMeta>
                    <TruncatedWithTooltip text={action.orderName}>
                      {(ref) => (
                        <MetaText ref={ref} $maxWidth="400px">
                          {action.orderName}
                        </MetaText>
                      )}
                    </TruncatedWithTooltip>
                    <MetaSeparator>|</MetaSeparator>
                    <TruncatedWithTooltip text={action.clientName}>
                      {(ref) => (
                        <MetaText ref={ref} $maxWidth="140px">
                          {action.clientName}
                        </MetaText>
                      )}
                    </TruncatedWithTooltip>
                  </JobMeta>
                </CardSubtitle>
              </CardTitleGroup>
              <MetricsRow>
                {DUMMY_METRICS.map((metric) => (
                  <MetricItem key={metric.label} $width="190px">
                    <MetricLabel>{metric.label}</MetricLabel>
                    <MetricValue>{metric.value}</MetricValue>
                  </MetricItem>
                ))}
              </MetricsRow>
            </CardBody>
            <CardFooter>
              <GradientOverlay />
              <FooterContent>
                <ImpactLeft>
                  <ImpactIconWrapper>
                    <SparkleIcon size={20} />
                  </ImpactIconWrapper>
                  <ImpactText>
                    <ImpactHighlight>{action.impactPercentage}</ImpactHighlight>
                    <TruncatedWithTooltip text={action.impactDescription}>
                      {(ref) => (
                        <ImpactDescription ref={ref}>{action.impactDescription}</ImpactDescription>
                      )}
                    </TruncatedWithTooltip>
                  </ImpactText>
                </ImpactLeft>
                <ActionButton>{action.buttonLabel}</ActionButton>
              </FooterContent>
            </CardFooter>
          </ActionCard>
        ))}
      </ContentSection>
    </RecommendedActionsContainer>
  );
};

export default RecommendedActionsWidget;
