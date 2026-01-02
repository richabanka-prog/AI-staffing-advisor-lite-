import React, { useMemo, useState } from "react";
import {
  PriorityActionsContainer,
  HeaderSection,
  HeaderRow,
  HeaderLeft,
  TitleText,
  AIIconContainer,
  HeaderRight,
  FilterButtonsContainer,
  FilterButton,
  Body,
  ActionsList,
  ActionCard,
  ActionCardHeader,
  BadgesContainer,
  PriorityBadge,
  CategoryBadge,
  ViewDetailsContainer,
  ViewDetailsText,
  ActionCardContent,
  ActionTitle,
  ActionDescription,
  EmptyStateContainer,
} from "./styles";

import Icon from "../../../../components/common/Icon";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";

// Dummy data structure
const DUMMY_DATA = [
  {
    id: 1,
    priority: "high",
    category: "Quick Wins",
    title: "URGENT: Initiate sourcing immediately for this untouched order - target 5 candidates within 48 hours",
    description: "'Summit Shippensburg_Packer_3rd Shift_Mon-Fri_$18_C' for Summit - Shippensburg"
  },
  {
    id: 2,
    priority: "high",
    category: "Risky Jobs",
    title: "Conduct immediate review: decide to either close, redefine, or aggressively re-source this 148-day old order",
    description: "'Summit Shippensburg_Packer_3rd Shift_Mon-Fri_$18_C' for Summit - Shippensburg"
  },
  {
    id: 3,
    priority: "medium",
    category: "Quick Wins",
    title: "Prioritize this order for immediate focus - schedule daily follow-ups with top candidates",
    description: "'Summit Shippensburg_Packer_3rd Shift_Mon-Fri_$18_C' for Summit - Shippensburg"
  },
  {
    id: 4,
    priority: "low",
    category: "Risky Jobs",
    title: "Prioritize this order for immediate focus - schedule daily follow-ups with top candidates",
    description: "'Summit Shippensburg_Packer_3rd Shift_Mon-Fri_$18_C' for Summit - Shippensburg"
  },
  {
    id: 5,
    priority: "high",
    category: "Quick Wins",
    title: "URGENT: Initiate sourcing immediately for this untouched order - target 5 candidates within 48 hours",
    description: "'Summit Shippensburg_Packer_3rd Shift_Mon-Fri_$18_C' for Summit - Shippensburg"
  },
  {
    id: 6,
    priority: "medium",
    category: "Risky Jobs",
    title: "Conduct immediate review: decide to either close, redefine, or aggressively re-source this 148-day old order",
    description: "'Summit Shippensburg_Packer_3rd Shift_Mon-Fri_$18_C' for Summit - Shippensburg"
  },
  {
    id: 7,
    priority: "low",
    category: "Quick Wins",
    title: "Prioritize this order for immediate focus - schedule daily follow-ups with top candidates",
    description: "'Summit Shippensburg_Packer_3rd Shift_Mon-Fri_$18_C' for Summit - Shippensburg"
  },
  {
    id: 8,
    priority: "high",
    category: "Risky Jobs",
    title: "URGENT: Initiate sourcing immediately for this untouched order - target 5 candidates within 48 hours",
    description: "'Summit Shippensburg_Packer_3rd Shift_Mon-Fri_$18_C' for Summit - Shippensburg"
  },
  {
    id: 9,
    priority: "medium",
    category: "Quick Wins",
    title: "Prioritize this order for immediate focus - schedule daily follow-ups with top candidates",
    description: "'Summit Shippensburg_Packer_3rd Shift_Mon-Fri_$18_C' for Summit - Shippensburg"
  },
  {
    id: 10,
    priority: "low",
    category: "Risky Jobs",
    title: "Prioritize this order for immediate focus - schedule daily follow-ups with top candidates",
    description: "'Summit Shippensburg_Packer_3rd Shift_Mon-Fri_$18_C' for Summit - Shippensburg"
  },
  {
    id: 11,
    priority: "high",
    category: "Quick Wins",
    title: "URGENT: Initiate sourcing immediately for this untouched order - target 5 candidates within 48 hours",
    description: "'Summit Shippensburg_Packer_3rd Shift_Mon-Fri_$18_C' for Summit - Shippensburg"
  },
  {
    id: 12,
    priority: "medium",
    category: "Risky Jobs",
    title: "Conduct immediate review: decide to either close, redefine, or aggressively re-source this 148-day old order",
    description: "'Summit Shippensburg_Packer_3rd Shift_Mon-Fri_$18_C' for Summit - Shippensburg"
  },
];

const PRIORITY_FILTERS = [
  { id: "all", label: "All" },
  { id: "high", label: "High" },
  { id: "medium", label: "Medium" },
  { id: "low", label: "Low" },
];

const PriorityActionsWidget = ({ data, config }) => {
  const [selectedFilter, setSelectedFilter] = useState("all");

  // Use dummy data if no data provided
  const actionsData = useMemo(() => {
    return data?.length ? data : DUMMY_DATA;
  }, [data]);

  // Filter actions based on selected priority
  const filteredActions = useMemo(() => {
    if (selectedFilter === "all") {
      return actionsData;
    }
    return actionsData.filter((action) => action.priority === selectedFilter);
  }, [actionsData, selectedFilter]);

  const handleViewDetails = (action) => {
    // Placeholder function - no action for now
    console.log("View details for action:", action);
  };

  const getPriorityBadgeStyle = (priority) => {
    switch (priority) {
      case "high":
        return {
          backgroundColor: "#FFEBEE",
          color: "#D32F2F",
        };
      case "medium":
        return {
          backgroundColor: "#FFF3E0",
          color: "#E65100",
        };
      case "low":
        return {
          backgroundColor: "#E3F2FD",
          color: "#1976D2",
        };
      default:
        return {
          backgroundColor: "#EFF3F8",
          color: "#718096",
        };
    }
  };

  const getPriorityLabel = (priority) => {
    switch (priority) {
      case "high":
        return "High Priority";
      case "medium":
        return "Medium Priority";
      case "low":
        return "Low Priority";
      default:
        return "Priority";
    }
  };

  return (
    <PriorityActionsContainer>
      <HeaderSection>
        <HeaderRow>
          <HeaderLeft>
            <AIIconContainer>
              <Icon name="ai" />
            </AIIconContainer>
            <TitleText>Priority Actions(12)</TitleText>
          </HeaderLeft>
          <HeaderRight>
            <FilterButtonsContainer>
              {PRIORITY_FILTERS.map((filter, index) => (
                <FilterButton
                  key={filter.id}
                  active={selectedFilter === filter.id}
                  isFirst={index === 0}
                  isLast={index === PRIORITY_FILTERS.length - 1}
                  onClick={() => setSelectedFilter(filter.id)}
                >
                  {filter.label}
                </FilterButton>
              ))}
            </FilterButtonsContainer>
          </HeaderRight>
        </HeaderRow>
      </HeaderSection>
      <Body>
        {filteredActions.length > 0 ? (
          <ActionsList>
            {filteredActions.map((action) => {
              const priorityStyle = getPriorityBadgeStyle(action.priority);
              return (
                <ActionCard key={action.id}>
                  <ActionCardHeader>
                    <BadgesContainer>
                      <PriorityBadge style={priorityStyle}>
                        {getPriorityLabel(action.priority)}
                      </PriorityBadge>
                      <CategoryBadge>{action.category}</CategoryBadge>
                    </BadgesContainer>
                    <ViewDetailsContainer onClick={() => handleViewDetails(action)}>
                      <ViewDetailsText>View Details</ViewDetailsText>
                      <Icon name="blueLeft" style={{ width: "12px", height: "11px" }} />
                    </ViewDetailsContainer>
                  </ActionCardHeader>
                  <ActionCardContent>
                    <ActionTitle>{action.title}</ActionTitle>
                    <ActionDescription>{action.description}</ActionDescription>
                  </ActionCardContent>
                </ActionCard>
              );
            })}
          </ActionsList>
        ) : (
          <EmptyStateContainer>
            <WidgetEmptyState />
          </EmptyStateContainer>
        )}
      </Body>
    </PriorityActionsContainer>
  );
};

export default PriorityActionsWidget;

