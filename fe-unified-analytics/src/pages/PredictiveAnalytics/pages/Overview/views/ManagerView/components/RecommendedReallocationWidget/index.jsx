import React, { useMemo } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, ArrowLeftRight } from "lucide-react";
import { Typography } from "@mui/material";

import Icon from "../../../../../../../../components/common/Icon";
import MagicAiIcon from "../../../../../../components/MagicAiIcon";
import { buildWorkforcePlanningUrl, WFP_TABLE_TABS } from "../../../../redirectHelpers";
import { SCROLL_TARGETS } from "../../../../../Analytics/scrollTargets";

import {
  WidgetContainer,
  Header,
  HeaderLeft,
  Title,
  Subtitle,
  WorkforcePlannerLink,
  RecommendationsContainer,
  RecommendationCard,
  RecruiterRow,
  RecruiterName,
  RecruiterHelper,
  RecipientPills,
  RecipientPill,
  OverflowPill,
  PredictedImpactBox,
  PredictedImpactInner,
  ImpactIconWrap,
  ImpactTextBlock,
  ImpactActionLine,
  ImpactActionEmphasis,
  ImpactPredictedLine,
  ImpactPredictedLabel,
  ImpactPredictedNumber,
  AffectedOrdersSummary,
  EmptyState,
} from "./styles";

const MAX_VISIBLE_RECIPIENTS = 4;

const formatNameFromEmail = (email) => {
  if (!email) return "Unknown";
  const namePart = email.split("@")[0].replace(/\./g, " ");
  return namePart
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const formatActionFromType = (type, fallbackAction) => {
  // Derive the bolded action verb shown in the predicted-impact banner from `type`.
  switch (type) {
    case "general_workload_balance":
      return "Balance workload across team";
    case "high_risk_reallocation":
      return "Get top performer attention";
    case "category_specialization":
      return "Specialize by category";
    default:
      return fallbackAction || "Reallocate workload";
  }
};

const findNumberAndTextFromString = (string) => {
  if (!string) return { number: "", text: "" };
  const numberRegex = /(\d+%?)/g;
  const number = (string.match(numberRegex) || [])[0] || "";
  const text = string.replace(numberRegex, "").trim();
  return { number, text };
};

const RecommendedReallocationWidget = ({ data }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const handleWorkforcePlannerClick = () => {
    navigate(
      buildWorkforcePlanningUrl({
        baseSearchParams: searchParams,
        tableTab: WFP_TABLE_TABS.REALLOCATION,
        highlight: SCROLL_TARGETS.WORKFORCE_RECRUITER_TABLE,
      })
    );
  };

  const recommendations = useMemo(() => {
    try {
      if (!data || !data.length) return [];

      let parsedData;
      const firstItem = data[0];

      if (typeof firstItem === "string") {
        parsedData = JSON.parse(firstItem);
      } else if (firstItem?.["Reallocation Recommendations"]) {
        parsedData = JSON.parse(firstItem["Reallocation Recommendations"]);
      } else if (firstItem?.type && firstItem?.from_recruiter) {
        parsedData = data;
      } else {
        return [];
      }

      return parsedData.map((item) => ({
        from_recruiter: item.from_recruiter || "",
        to_recruiters: Array.isArray(item.to_recruiters) ? item.to_recruiters : [],
        type: item.type || "",
        reason: item.reason || "",
        action: item.action || "",
        action_type: item.action_type || "",
        category: item.category || "",
        expected_improvement: item.expected_improvement || "",
        num_orders: parseInt(item.num_orders || "0", 10),
        order_ids: item.order_ids || [],
      }));
    } catch (error) {
      console.error("Error parsing reallocation data:", error);
      return [];
    }
  }, [data]);

  return (
    <WidgetContainer>
      <Header>
        <HeaderLeft>
          <Title>Recommended reallocations</Title>
          <Subtitle>Orders that could be reassigned to improve team performance</Subtitle>
        </HeaderLeft>
        <WorkforcePlannerLink onClick={handleWorkforcePlannerClick}>
          Workforce planner <ArrowRight size={14} strokeWidth={2} />
        </WorkforcePlannerLink>
      </Header>

      <RecommendationsContainer>
        {recommendations.length === 0 ? (
          <EmptyState>
            <Icon
              name="check-circle"
              width={48}
              height={48}
              style={{ color: "#CBD5E1", marginBottom: "1rem" }}
            />
            <div style={{ fontSize: "14px", fontWeight: 500 }}>No reallocation recommendations</div>
          </EmptyState>
        ) : (
          recommendations.map((rec, idx) => {
            const recipients = rec.to_recruiters.map(formatNameFromEmail);
            const visibleRecipients = recipients.slice(0, MAX_VISIBLE_RECIPIENTS);
            const overflowCount = recipients.length - visibleRecipients.length;

            const actionEmphasis = formatActionFromType(rec.type, rec.action);
            const { number: improvementNumber, text: improvementText } =
              findNumberAndTextFromString(rec.expected_improvement);

            const totalOrders = rec.num_orders || 0;

            return (
              <RecommendationCard key={idx}>
                <RecruiterRow>
                  <RecruiterName>{formatNameFromEmail(rec.from_recruiter)}</RecruiterName>
                  <RecruiterHelper>
                    can be reallocated to <ArrowLeftRight size={14} strokeWidth={1.75} />
                  </RecruiterHelper>
                </RecruiterRow>

                <RecipientPills>
                  {visibleRecipients.map((name, i) => (
                    <RecipientPill key={`${name}-${i}`}>
                      <Typography variant="body1Regular" color="text.dark" component="span">
                        {name}
                      </Typography>
                    </RecipientPill>
                  ))}
                  {overflowCount > 0 && (
                    <OverflowPill>
                      <Typography variant="body1Regular" color="text.dark" component="span">
                        +{overflowCount}
                      </Typography>
                    </OverflowPill>
                  )}
                </RecipientPills>

                <PredictedImpactBox>
                  <PredictedImpactInner>
                    <ImpactIconWrap>
                      <MagicAiIcon width={14} height={20} />
                    </ImpactIconWrap>
                    <ImpactTextBlock>
                      <ImpactActionLine>
                        You need to <ImpactActionEmphasis>{actionEmphasis}</ImpactActionEmphasis>
                      </ImpactActionLine>
                      <ImpactPredictedLine>
                        <ImpactPredictedLabel>Predicted Impact:</ImpactPredictedLabel>{" "}
                        <ImpactPredictedNumber>{improvementNumber}</ImpactPredictedNumber>{" "}
                        {improvementText}
                      </ImpactPredictedLine>
                    </ImpactTextBlock>
                  </PredictedImpactInner>
                </PredictedImpactBox>

                <AffectedOrdersSummary>
                  <strong>{totalOrders}</strong> affected Orders to Reallocate
                </AffectedOrdersSummary>
              </RecommendationCard>
            );
          })
        )}
      </RecommendationsContainer>
    </WidgetContainer>
  );
};

export default RecommendedReallocationWidget;
