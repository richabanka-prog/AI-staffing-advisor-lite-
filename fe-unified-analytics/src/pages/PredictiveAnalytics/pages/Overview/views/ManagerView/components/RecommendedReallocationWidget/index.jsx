import React, { useMemo } from "react";
import styled from "styled-components";
import Icon from "../../../../../../../../components/common/Icon";
import Tooltip from "../../../../../../../../components/common/Tooltip";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
const WidgetContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  height: 600px;
  max-height: 100%;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  overflow-y: auto;
`;

const Header = styled.div`
  margin-bottom: 1rem;
`;

const Title = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #3d4759;
`;

const Subtitle = styled.div`
  font-size: 14px;
  color: #64748b;
`;

const RecommendationsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  overflow-x: hidden;
  flex: 1;
  min-height: 0;
`;

const RecommendationCard = styled.div`
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 16px;
  transition: all 0.2s ease;

  &:hover {
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  }
`;

const TransferHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.25rem;
`;

const RecruiterSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
`;

const Label = styled.div`
  font-size: 14px;
  color: #64748b;
  font-weight: 400;
`;

const RecruiterInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const AvatarCircle = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 13px;
  color: #4c1d95;
  background-color: #c7d2fe;
  flex-shrink: 0;
`;

const RecruiterName = styled.div`
  font-size: 15px;
  font-weight: 500;
  color: #1e293b;
`;

const MultipleRecruiters = styled.div`
  display: flex;
  flex-direction: row;
  gap: 4px;
  align-items: center;
`;

const ArrowIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: #cbd5e1;
  flex-shrink: 0;
`;

const BadgeContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
  margin-bottom: 0.75rem;
`;

const TypeBadge = styled.span`
  padding: 0.375rem 0.75rem;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  background-color: ${(props) => {
    switch (props.type) {
      case "high_risk_reallocation":
        return "#FEE2E2";
      case "category_specialization":
        return "#E0E7FF";
      case "general_workload_balance":
        return "#FEF3C7";
      default:
        return "#F3F4F6";
    }
  }};
  color: ${(props) => {
    switch (props.type) {
      case "high_risk_reallocation":
        return "#DC2626";
      case "category_specialization":
        return "#4338CA";
      case "general_workload_balance":
        return "#D97706";
      default:
        return "#4B5563";
    }
  }};
  white-space: nowrap;
  flex-shrink: 0;
`;

const ActionTypeBadge = styled.span`
  padding: 0.375rem 0.75rem;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  background-color: ${(props) => (props.actionType === "Strategic" ? "#ECFDF5" : "#EFF6FF")};
  color: ${(props) => (props.actionType === "Strategic" ? "#059669" : "#2563EB")};
  white-space: nowrap;
  flex-shrink: 0;
`;

const CategoryBadge = styled.span`
  padding: 0.375rem 0.75rem;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 500;
  background-color: #f3f4f6;
  color: #4b5563;
  white-space: nowrap;
  flex-shrink: 0;
`;

const ActionText = styled.div`
  font-size: 13px;
  color: #475569;
  font-weight: 400;
  line-height: 1.5;
`;

const ImpactSection = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
`;

const ImpactItem = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  background: #f7fafc;
  padding: 12px 20px;
  border-radius: 8px;
`;

const ImpactIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: #22c55e !important;
  background: #dbffe5;
  padding: 4px;
  border-radius: 4px;
`;

const ImpactContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;
`;

const ImpactValue = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: #388e3c;
  line-height: 1.3;
`;
const ImpactValueLabel = styled.div`
  font-size: 14px;
  color: #3d4759;
  font-weight: 500;
`;

const ImpactLabel = styled.div`
  font-size: 14px;
  color: #718096;
  font-weight: 500;
`;

const InfoIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  color: #60a5fa;
  margin-top: 1px;
  background: #e3f2fd;
  padding: 4px;
  border-radius: 4px;
`;

const OrdersValue = styled.div`
  font-size: 20px;
  font-weight: 600;
  color: #2196f3;
  line-height: 1.3;
`;

const OrdersValueLabel = styled.div`
  font-size: 14px;
  color: #3d4759;
  font-weight: 500;
`;
const OrdersLabel = styled.div`
  font-size: 14px;
  color: #718096;
  font-weight: 500;
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 3rem 1rem;
  color: #94a3b8;
  text-align: center;
`;
const StyledLabelDivWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const RecommendedReallocationWidget = ({ data }) => {
  const recommendations = useMemo(() => {
    try {
      if (!data || !data.length) return [];

      // Check if data is wrapped in a field or is the array directly
      let parsedData;
      const firstItem = data[0];

      if (typeof firstItem === "string") {
        // If the entire data is a stringified array
        parsedData = JSON.parse(firstItem);
      } else if (firstItem?.["Reallocation Recommendations"]) {
        // If wrapped in a field
        parsedData = JSON.parse(firstItem["Reallocation Recommendations"]);
      } else if (firstItem?.type && firstItem?.from_recruiter) {
        // If it's already the parsed array of recommendations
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

  const getInitials = (email) => {
    if (!email) return "??";
    const namePart = email.split("@")[0];
    const parts = namePart.split(/[._]/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return namePart.substring(0, 2).toUpperCase();
  };

  const formatNameFromEmail = (email) => {
    if (!email) return "Unknown";
    const namePart = email.split("@")[0].replace(/\./g, " ");
    return namePart
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const formatType = (type) => {
    if (!type) return "";
    return type
      .replace(/_/g, " ")
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };
  const findNumberAndTextFromString = (string) => {
    const numberRegex = /(\d+%?)/g;
    const number = string.match(numberRegex);
    const text = string.replace(numberRegex, "");
    return { number, text };
  };
  return (
    <WidgetContainer>
      <Header>
        <Title>Recommended reallocations</Title>
        <Subtitle>Orders that could be reassigned to improve team performance</Subtitle>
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
          recommendations.map((recommendation, index) => (
            <RecommendationCard key={index}>
              <TransferHeader>
                <RecruiterSection>
                  <RecruiterInfo>
                    <AvatarCircle>{getInitials(recommendation.from_recruiter)}</AvatarCircle>
                    <StyledLabelDivWrapper>
                      <Label>From</Label>
                      <RecruiterName>
                        {formatNameFromEmail(recommendation.from_recruiter)}
                      </RecruiterName>
                    </StyledLabelDivWrapper>
                  </RecruiterInfo>
                </RecruiterSection>

                <ArrowIcon>
                  {/* <Icon name="arrow-right" width={24} height={24} /> */}
                  <ArrowForwardIcon style={{ color: "#64748B", fontSize: "24px" }} />
                </ArrowIcon>

                <RecruiterSection>
                  {recommendation.to_recruiters.length === 1 ? (
                    <RecruiterInfo>
                      <AvatarCircle>{getInitials(recommendation.to_recruiters[0])}</AvatarCircle>
                      <StyledLabelDivWrapper>
                        <Label>To</Label>
                        <RecruiterName>
                          {formatNameFromEmail(recommendation.to_recruiters[0])}
                        </RecruiterName>
                      </StyledLabelDivWrapper>
                    </RecruiterInfo>
                  ) : (
                    <MultipleRecruiters>
                      {/* {recommendation.to_recruiters.map((recruiter, idx) => (
                        <RecruiterInfo key={idx}>
                          <AvatarCircle style={{ width: '32px', height: '32px', fontSize: '11px' }}>
                            {getInitials(recruiter)}
                          </AvatarCircle>
                          <RecruiterName style={{ fontSize: '13px' }}>
                            {formatNameFromEmail(recruiter)}
                          </RecruiterName>
                        </RecruiterInfo>
                      ))} */}
                      {
                        <RecruiterInfo key={recommendation.to_recruiters[0]}>
                          <AvatarCircle>
                            {getInitials(recommendation.to_recruiters[0])}
                          </AvatarCircle>
                          <StyledLabelDivWrapper>
                            <Label>To</Label>
                            <RecruiterName style={{ fontSize: "13px" }}>
                              {formatNameFromEmail(recommendation.to_recruiters[0])}
                            </RecruiterName>
                          </StyledLabelDivWrapper>
                        </RecruiterInfo>
                      }
                      <Tooltip
                        text={recommendation.to_recruiters
                          .slice(1)
                          .map((recruiter) => formatNameFromEmail(recruiter))
                          .join(", ")}
                        position="left"
                      >
                        {" "}
                        <div style={{ fontSize: "13px", fontWeight: 500, color: "#64748B" }}>
                          + {recommendation.to_recruiters.length - 1} more
                        </div>
                      </Tooltip>
                    </MultipleRecruiters>
                  )}
                </RecruiterSection>
              </TransferHeader>

              <BadgeContainer>
                <TypeBadge type={recommendation.type}>{formatType(recommendation.type)}</TypeBadge>
                {/* {recommendation.action_type && (
                  <ActionTypeBadge actionType={recommendation.action_type}>
                    {recommendation.action_type}
                  </ActionTypeBadge>
                )}
                {recommendation.category && (
                  <CategoryBadge>
                    {recommendation.category}
                  </CategoryBadge>
                )} */}
                <ActionText>{recommendation.reason}</ActionText>
              </BadgeContainer>

              <ImpactSection>
                <ImpactItem>
                  <ImpactIcon>
                    {/* <Icon name="trend-up-blue" width={18} height={18} style={{}} /> */}
                    <TrendingUpIcon style={{ color: "#388E3C", fontSize: "16px" }} />
                  </ImpactIcon>
                  <ImpactContent>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "flex-end",
                        gap: "4px",
                      }}
                    >
                      <ImpactValue>
                        {findNumberAndTextFromString(recommendation.expected_improvement).number}
                      </ImpactValue>
                      <ImpactValueLabel>
                        {findNumberAndTextFromString(recommendation.expected_improvement).text}
                      </ImpactValueLabel>
                    </div>
                    <ImpactLabel>Expected impact</ImpactLabel>
                  </ImpactContent>
                </ImpactItem>

                <ImpactItem>
                  <InfoIcon>
                    {/* <Icon name="CRM__errorInfo" width={18} height={18} /> */}
                    <InfoOutlinedIcon style={{ color: "#2196F3", fontSize: "16px" }} />
                  </InfoIcon>
                  <ImpactContent>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "flex-end",
                        gap: "4px",
                      }}
                    >
                      <OrdersValue>{recommendation.num_orders}</OrdersValue>
                      <OrdersValueLabel>orders to reallocate</OrdersValueLabel>
                    </div>
                    <OrdersLabel>Affected orders</OrdersLabel>
                  </ImpactContent>
                </ImpactItem>
              </ImpactSection>
            </RecommendationCard>
          ))
        )}
      </RecommendationsContainer>
    </WidgetContainer>
  );
};

export default RecommendedReallocationWidget;
