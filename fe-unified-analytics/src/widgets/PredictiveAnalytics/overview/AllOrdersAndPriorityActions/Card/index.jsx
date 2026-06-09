import React from "react";
import {
  CardContainer,
  SelectedBadge,
  CardBody,
  TitleSection,
  JobTitle,
  CategoryRow,
  CategoryText,
  CategorySeparator,
  MetricsRow,
  MetricItem,
  MetricLabel,
  MetricValue,
  RiskChip,
  ActionFooter,
  ActionFooterLeft,
  ActionFooterText,
  ChevronButton,
} from "./styles";

import Icon from "../../../../../components/common/Icon";

const RISK_CHIP_STYLES = {
  "very low": { backgroundColor: "#E3F2FD", color: "#1976D2" },
  low: { backgroundColor: "#E3F2FD", color: "#1976D2" },
  medium: { backgroundColor: "#FFF3E0", color: "#E65100" },
  high: { backgroundColor: "#FFEBEE", color: "#D32F2F" },
  "very high": { backgroundColor: "#FFEBEE", color: "#D32F2F" },
};

const OrderCard = ({ order, selected, onClick }) => {
  const riskKey = (order.riskLevel || "").toLowerCase();
  const riskStyle = RISK_CHIP_STYLES[riskKey] || { backgroundColor: "#EFF3F8", color: "#718096" };
  const actionCount = order.priorityActionCount || 0;

  return (
    <CardContainer $selected={selected} onClick={onClick}>
      {selected && (
        <SelectedBadge aria-hidden>
          <svg
            width="14"
            height="11"
            viewBox="0 0 14 11"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 5.5L5 9.5L13 1.5"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </SelectedBadge>
      )}
      <CardBody>
        <TitleSection>
          <JobTitle>{order.title}</JobTitle>
          {(order.category || order.client) && (
            <CategoryRow>
              {order.category && <CategoryText>{order.category}</CategoryText>}
              {order.category && order.client && <CategorySeparator />}
              {order.client && <CategoryText>{order.client}</CategoryText>}
            </CategoryRow>
          )}
        </TitleSection>

        <MetricsRow>
          <MetricItem>
            <MetricLabel>Days open</MetricLabel>
            <MetricValue>{order.daysOpen ?? "-"}</MetricValue>
          </MetricItem>
          <MetricItem>
            <MetricLabel>Fill Probability</MetricLabel>
            <MetricValue>{order.fillProbability ?? "-"}</MetricValue>
          </MetricItem>
          <MetricItem>
            <MetricLabel>Time to Fill</MetricLabel>
            <MetricValue>{order.timeToFill ?? "-"}</MetricValue>
          </MetricItem>
          <MetricItem>
            <MetricLabel>Risk Level</MetricLabel>
            <RiskChip style={riskStyle}>{order.riskLevel || "-"}</RiskChip>
          </MetricItem>
          {order.orderPurpose && (
            <MetricItem>
              <MetricLabel>Order Purpose</MetricLabel>
              <MetricValue style={{ textTransform: "capitalize" }}>
                {order.orderPurpose}
              </MetricValue>
            </MetricItem>
          )}
        </MetricsRow>
      </CardBody>

      {actionCount > 0 && (
        <ActionFooter>
          <ActionFooterLeft>
            <Icon name="ai" style={{ width: 19, height: 18 }} />
            <ActionFooterText>
              {actionCount} Required priority action{actionCount !== 1 ? "s" : ""}
            </ActionFooterText>
          </ActionFooterLeft>
          <ChevronButton>
            <Icon name="chevron-right-blue" />
          </ChevronButton>
        </ActionFooter>
      )}
    </CardContainer>
  );
};

export default OrderCard;
