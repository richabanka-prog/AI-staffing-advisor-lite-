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
  ActionTitle,
  ActionDescription,
  ActionCardContentContainer,
  ActionCardContentLeft,
  ActionCardContentRight,
  EmptyStateContainer,
} from "./styles";

import Icon from "../../../../components/common/Icon";
import WidgetEmptyState from "../../../../components/common/WidgetEmptyState";
import WidgetLoader from "../../../../components/common/WidgetLoader";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";

const PRIORITY_FILTERS = [
  { id: "all", label: "All" },
  { id: "high", label: "High" },
  { id: "medium", label: "Medium" },
  { id: "low", label: "Low" },
];

const PriorityActionsWidget = ({ data, config, insightsData, onViewDetails, isLoading }) => {
  const [selectedFilter, setSelectedFilter] = useState("all");

  // Transform insights API data to PriorityActions format
  const actionsData = useMemo(() => {
    if (!insightsData || !insightsData.length) return [];

    try {
      return insightsData.map((item, index) => {
        // Parse JSON strings from API
        const tags = JSON.parse(item["Tags"] || "[]");

        // Determine category based on tags
        let category = "Quick Wins"; // default
        if (tags.includes("Risk")) {
          category = "Risky Orders";
        } else if (tags.includes("Quick Win")) {
          category = "Quick Wins";
        }

        return {
          id: index,
          priority: (item["Priority"] || "medium").toLowerCase(),
          category: category,
          title: item["Title"] || "",
          description: item["Description"] || "",
          // Store original title for matching
          originalTitle: item["Title"] || "",
          recommendations: JSON.parse(item["Recommendations"] || "{}"),
        };
      });
    } catch (error) {
      console.error("Error parsing insights data in PriorityActions:", error);
      return [];
    }
  }, [insightsData]);

  // Filter actions based on selected priority
  const filteredActions = useMemo(() => {
    if (selectedFilter === "all") {
      return actionsData;
    }
    return actionsData.filter((action) => action.priority === selectedFilter);
  }, [actionsData, selectedFilter]);
  console.log("filteredActionsNishant", filteredActions.map((action) => action?.recommendations.actions.filter((action) => action.action_type === "Immediate")[0]?.action));
  const handleViewDetails = (action) => {
    if (onViewDetails) {
      onViewDetails(action);
    }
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
            <TitleText>Priority Actions({actionsData.length})</TitleText>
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
        {isLoading ? (
          <EmptyStateContainer>
            <WidgetLoader />
          </EmptyStateContainer>
        ) : filteredActions.length > 0 ? (
          <ActionsList>
            {filteredActions.map((action) => {
              const priorityStyle = getPriorityBadgeStyle(action.priority);
              return (
                <ActionCard key={action.id} onClick={() => handleViewDetails(action)}>
                  <ActionCardHeader>
                    <BadgesContainer>
                      <PriorityBadge style={priorityStyle}>
                        {getPriorityLabel(action.priority)}
                      </PriorityBadge>
                      <CategoryBadge>{action.category}</CategoryBadge>
                    </BadgesContainer>
                    {/* <ViewDetailsContainer onClick={() => handleViewDetails(action)}>
                      <ViewDetailsText>View Details</ViewDetailsText>
                      <Icon name="blueLeft" style={{ width: "12px", height: "11px" }} />
                    </ViewDetailsContainer> */}
                  </ActionCardHeader>
                  <ActionCardContentContainer>
                    <ActionCardContentLeft>
                      <ActionTitle>{action.recommendations.actions.filter((action) => action.action_type === "Immediate")[0]?.action || ""}</ActionTitle>
                      <ActionDescription>{action.title}</ActionDescription>
                    </ActionCardContentLeft>
                    <ActionCardContentRight>
                      <Icon name="chevron-right-blue" />
                    </ActionCardContentRight>
                  </ActionCardContentContainer>
                </ActionCard>
              );
            })}
          </ActionsList>
        ) : (
          <EmptyStateContainer>
            <EmptyStateWithSVG />
          </EmptyStateContainer>
        )}
      </Body>
    </PriorityActionsContainer>
  );
};

export default PriorityActionsWidget;

