import React, { useMemo, useState } from "react";

import {
  WidgetContainer,
  WidgetHeader,
  WidgetTitle,
  WidgetSubtitle,
  ContentArea,
  VerticalDivider,
  LeftPanel,
  LeftPanelHeader,
  PanelTitle,
  StatsRow,
  StatText,
  StatDot,
  OrdersList,
  PaginationBar,
  PaginationGroup,
  PaginationText,
  PageButton,
  ItemsPerPageSelect,
  RightPanel,
  RightPanelHeader,
  PriorityTitleRow,
  AIIconContainer,
  PrioritySubtitle,
  ShowingActionsContent,
  ShowingActionsLabel,
  ShowingActionsOrderTitle,
  ClearFilterButton,
  FilterTabsContainer,
  FilterButtonGroup,
  FilterButton,
  ActionsList,
  ActionItem,
  ActionItemHeader,
  BadgesContainer,
  PriorityLevelBadge,
  ViewDetailsLink,
  ViewDetailsText,
  ActionTitle,
  ActionDescription,
  ActionContentBlock,
  ActionOrderRef,
  EmptyStateContainer,
  Badge,
} from "./styles";

import {
  TriangleAlert,
  FileInput,
  Filter,
  User,
  CircleCheckBig,
  X,
} from "lucide-react";

import OrderCard from "./Card";
import Icon from "../../../../components/common/Icon";
import EmptyStateWithSVG from "../../../../pages/PredictiveAnalytics/components/EmptyStateWithSVG";
import { INSIGHT_TAG_MAP } from "../../../../pages/PredictiveAnalytics/constants";

const ITEMS_PER_PAGE_OPTIONS = [5, 10, 20];

const PRIORITY_FILTER_OPTIONS = ["All", "High", "Medium", "Low"];

const PRIORITY_BADGE_STYLES = {
  high: { backgroundColor: "#FFEBEE", color: "#D32F2F" },
  medium: { backgroundColor: "#FFF3E0", color: "#E65100" },
  low: { backgroundColor: "#E3F2FD", color: "#1976D2" },
};

// Tag icons mapping
export const TAG_ICON_MAP = {
  "Quick Win": <CircleCheckBig height={16} width={16} />,
  Risk: <TriangleAlert height={16} width={16} />,
  "Funnel Bottleneck": <Filter height={16} width={16} />,
  Withdrawal: <FileInput height={16} width={16} />,
  "Recruiter Overload": <User height={16} width={16} />,
};

const getPriorityBadgeStyle = (level) => {
  const key = (level || "").toLowerCase();
  return (
    PRIORITY_BADGE_STYLES[key] || {
      backgroundColor: "#EFF3F8",
      color: "#718096",
    }
  );
};

const formatPriorityLabel = (level) => {
  if (!level) return "";
  const lower = level.toLowerCase();
  if (lower === "high") return "High Priority";
  if (lower === "medium") return "Medium Priority";
  if (lower === "low") return "Low Priority";
  return level;
};

const formatFillProbability = (value) => {
  if (value == null || value === "") return "-";
  const num = Number(value);
  if (isNaN(num)) return "-";
  return parseFloat((num * 100).toFixed(1)) + "%";
};

const formatTimeToFill = (value) => {
  if (value == null || value === "") return "-";
  const num = Number(value);
  if (isNaN(num)) return "-";
  return Math.round(num) + "d";
};

const WarningIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ flexShrink: 0 }}
  >
    <path
      d="M8 2L14 12H2L8 2Z"
      stroke="#1A202C"
      strokeWidth="1.5"
      strokeLinejoin="round"
      fill="none"
    />
    <path d="M8 6V9" stroke="#1A202C" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="8" cy="10.5" r="1" fill="#1A202C" />
  </svg>
);

const AllOrders = ({
  data,
  priorityActionsData,
  config,
  onDetailedInsights,
}) => {
  const [selectedOrderIndex, setSelectedOrderIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [priorityFilter, setPriorityFilter] = useState("All");

  const priorityActions = useMemo(() => {
    if (!priorityActionsData || !priorityActionsData.length) return [];
    return priorityActionsData.map((item, index) => ({
      id: index,
      insightId: item.insight_id || "",
      orderId: item.order_id || "",
      heading: item.heading || "",
      action: item.action || "",
      actionType: item.action_type || "",
      priorityLevel: item.priority_level || item.priority || "",
      tag: item.tag || "",
      category: item.category || "",
      orderRef: item.order_ref || item.order_title || "",
    }));
  }, [priorityActionsData]);

  const actionCountByInsightId = useMemo(() => {
    const counts = {};
    priorityActions.forEach((pa) => {
      if (pa.insightId) {
        counts[pa.insightId] = (counts[pa.insightId] || 0) + 1;
      }
    });
    return counts;
  }, [priorityActions]);

  const orders = useMemo(() => {
    if (!data || !data.length) return [];
    try {
      return data.map((item, index) => ({
        id: index,
        title: item.order_title || "",
        category: item.order_category || "",
        client: item.client_name || "",
        daysOpen: item.days_open != null ? item.days_open : "-",
        fillProbability: formatFillProbability(item.fill_probability),
        timeToFill: formatTimeToFill(item.avg_time_to_fill_days),
        riskLevel: item.risk_level || "",
        insightId: item.insight_id || "",
        priorityActionCount: actionCountByInsightId[item.insight_id] || 0,
      }));
    } catch (error) {
      console.error("Error parsing orders data:", error);
      return [];
    }
  }, [data, actionCountByInsightId]);

  const totalPages = Math.max(1, Math.ceil(orders.length / itemsPerPage));

  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return orders.slice(start, start + itemsPerPage);
  }, [orders, currentPage, itemsPerPage]);

  const immediateActionCount = useMemo(() => {
    return orders.filter((o) => o.priorityActionCount > 0).length;
  }, [orders]);

  const selectedOrder =
    selectedOrderIndex !== null ? orders[selectedOrderIndex] : null;

  const filteredActions = useMemo(() => {
    let actions = priorityActions;
    if (selectedOrder) {
      actions = actions.filter((a) => a.insightId === selectedOrder.insightId);
    }
    if (priorityFilter !== "All") {
      actions = actions.filter(
        (a) =>
          (a.priorityLevel || "").toLowerCase() ===
          priorityFilter.toLowerCase(),
      );
    }
    return actions;
  }, [selectedOrder, priorityActions, priorityFilter]);

  const handleOrderClick = (orderGlobalIndex) => {
    setSelectedOrderIndex((prev) =>
      prev === orderGlobalIndex ? null : orderGlobalIndex,
    );
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  return (
    <WidgetContainer>
      <WidgetHeader>
        <WidgetTitle>
          {config?.title || "All Orders and Priority Actions"}
        </WidgetTitle>
        <WidgetSubtitle>
          Click on orders card to view their priority actions
        </WidgetSubtitle>
      </WidgetHeader>

      <ContentArea>
        <LeftPanel>
          <LeftPanelHeader>
            <PanelTitle>My Orders</PanelTitle>
            <StatsRow>
              <StatText>{orders.length} active Orders</StatText>
              {immediateActionCount > 0 && (
                <>
                  <StatDot />
                  <StatText>
                    {immediateActionCount} require immediate action
                  </StatText>
                </>
              )}
            </StatsRow>
          </LeftPanelHeader>

          <OrdersList>
            {paginatedOrders.length > 0 ? (
              paginatedOrders.map((order) => (
                <OrderCard
                  key={order.id}
                  order={order}
                  selected={selectedOrderIndex === order.id}
                  onClick={() => handleOrderClick(order.id)}
                />
              ))
            ) : (
              <EmptyStateContainer>
                <EmptyStateWithSVG />
              </EmptyStateContainer>
            )}
          </OrdersList>

          {orders.length > 0 && (
            <PaginationBar>
              <PaginationGroup>
                <PaginationText>Items per page:</PaginationText>
                <ItemsPerPageSelect
                  value={itemsPerPage}
                  onChange={handleItemsPerPageChange}
                >
                  {ITEMS_PER_PAGE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </ItemsPerPageSelect>
              </PaginationGroup>
              <PaginationGroup>
                <PaginationText>
                  {currentPage} of {totalPages}
                </PaginationText>
                <PageButton
                  disabled={currentPage <= 1}
                  onClick={() => handlePageChange(currentPage - 1)}
                >
                  &#8249;
                </PageButton>
                <PageButton
                  disabled={currentPage >= totalPages}
                  onClick={() => handlePageChange(currentPage + 1)}
                >
                  &#8250;
                </PageButton>
              </PaginationGroup>
            </PaginationBar>
          )}
        </LeftPanel>

        <VerticalDivider />

        <RightPanel>
          <RightPanelHeader $hasSelectedOrder={!!selectedOrder}>
            <PriorityTitleRow>
              <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <AIIconContainer>
                  <Icon name="ai" style={{ width: 28, height: 28 }} />
                </AIIconContainer>
                <PanelTitle>My Priority actions</PanelTitle>
              </div>
              {selectedOrder && (
                <ClearFilterButton
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedOrderIndex(null);
                  }}
                >
                  Clear Filter <X size={16} />
                </ClearFilterButton>
              )}
            </PriorityTitleRow>
            {selectedOrder ? (
              <ShowingActionsContent>
                <ShowingActionsLabel>Showing actions for:</ShowingActionsLabel>
                <ShowingActionsOrderTitle>
                  {selectedOrder.title}
                </ShowingActionsOrderTitle>
              </ShowingActionsContent>
            ) : (
              <PrioritySubtitle>
                Priority actions for all orders
              </PrioritySubtitle>
            )}
          </RightPanelHeader>

          <ActionsList>
            <FilterTabsContainer>
              <FilterButtonGroup>
                {PRIORITY_FILTER_OPTIONS.map((option) => (
                  <FilterButton
                    key={option}
                    $active={priorityFilter === option}
                    onClick={() => setPriorityFilter(option)}
                  >
                    {option}
                  </FilterButton>
                ))}
              </FilterButtonGroup>
            </FilterTabsContainer>

            {filteredActions.length > 0 ? (
              filteredActions.map((action) => (
                <ActionItem key={action.id}>
                  <ActionItemHeader>
                    <BadgesContainer>
                      {action.priorityLevel && (
                        <PriorityLevelBadge
                          style={getPriorityBadgeStyle(action.priorityLevel)}
                        >
                          {formatPriorityLabel(action.priorityLevel)}
                        </PriorityLevelBadge>
                      )}
                      {action.tag && INSIGHT_TAG_MAP[action.tag] && (
                        <Badge
                          style={{
                            backgroundColor: "#EFF3F8",
                            color: "#3D4759",
                          }}
                        >
                          {TAG_ICON_MAP[action.tag]}
                          <span>
                            {INSIGHT_TAG_MAP[action.tag]?.label || action.tag}
                          </span>
                        </Badge>
                      )}
                    </BadgesContainer>
                    <ViewDetailsLink
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onDetailedInsights) {
                          onDetailedInsights({
                            openDetailedView: true,
                            insight_id: action.insightId,
                            "Insight Group": "tag",
                            "Insight Group Value": action.tag || "Risk",
                          });
                        }
                      }}
                    >
                      <ViewDetailsText>View Details</ViewDetailsText>
                      <Icon name="blueLeft" style={{ width: 12, height: 11 }} />
                    </ViewDetailsLink>
                  </ActionItemHeader>
                  <ActionContentBlock>
                    <ActionTitle>{action.heading}</ActionTitle>
                    <ActionDescription>{action.action}</ActionDescription>
                    {action.orderRef && (
                      <ActionOrderRef>{action.orderRef}</ActionOrderRef>
                    )}
                  </ActionContentBlock>
                </ActionItem>
              ))
            ) : (
              <EmptyStateContainer>
                <EmptyStateWithSVG
                  text="No priority actions to show here"
                  subtext="There is no action required matching your selected order"
                />
              </EmptyStateContainer>
            )}
          </ActionsList>
        </RightPanel>
      </ContentArea>
    </WidgetContainer>
  );
};

export default AllOrders;
