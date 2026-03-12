import styled from "styled-components";

export const WidgetContainer = styled.div`
  width: 100%;
  height: 700px;
  background: #FFFFFF;
  border: 1px solid #E2E8F0;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

export const WidgetHeader = styled.div`
  padding: 16px 24px;
  border-bottom: 1px solid #E2E6F1;
  border-radius: 10px 10px 0 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex-shrink: 0;
`;

export const WidgetTitle = styled.p`
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: #1A202C;
  margin: 0;
`;

export const WidgetSubtitle = styled.p`
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #3D4759;
  margin: 0;
`;

export const ContentArea = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
  overflow: hidden;
`;

export const VerticalDivider = styled.div`
  width: 1px;
  background: #E2E6F1;
  flex-shrink: 0;
`;

/* ── Left Panel: My Job Orders ── */

export const LeftPanel = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
`;

export const LeftPanelHeader = styled.div`
  padding: 20px 32px 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex-shrink: 0;
`;

export const PanelTitle = styled.p`
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  color: #1A202C;
  margin: 0;
`;

export const StatsRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const StatText = styled.span`
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #718096;
`;

export const StatDot = styled.div`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #718096;
  flex-shrink: 0;
`;

export const OrdersList = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-height: 0;

  scrollbar-width: thin;
  scrollbar-color: #CBD5E0 transparent;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: #CBD5E0;
    border-radius: 4px;
  }
`;

export const PaginationBar = styled.div`
  padding: 16px;
  border-top: 1px solid #E2E8F0;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 20px;
  flex-shrink: 0;
  background: #FFFFFF;
`;

export const PaginationGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const PaginationText = styled.span`
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  color: #1A202C;
`;

export const PaginationBold = styled.span`
  font-size: 12px;
  font-weight: 600;
  line-height: normal;
  color: #1A202C;
`;

export const PageButton = styled.button`
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  cursor: ${({ disabled }) => (disabled ? "default" : "pointer")};
  opacity: ${({ disabled }) => (disabled ? 0.4 : 1)};
  padding: 0;
  color: #718096;
`;

export const ItemsPerPageSelect = styled.select`
  border: none;
  background: none;
  font-size: 12px;
  font-weight: 600;
  color: #1A202C;
  cursor: pointer;
  outline: none;
  padding: 0;
`;

/* ── Right Panel: My Priority Actions ── */

export const RightPanel = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
`;

export const RightPanelHeader = styled.div`
  padding: ${({ $hasSelectedOrder }) => ($hasSelectedOrder ? "20px 32px" : "20px 32px 0")};
  display: flex;
  flex-direction: column;=
  flex-shrink: 0;
  background: ${({ $hasSelectedOrder }) => ($hasSelectedOrder ? "#F7FAFC" : "transparent")};
`;

export const PriorityTitleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
`;

export const AIIconContainer = styled.div`
  display: flex;
  align-items: center;

  img {
    width: 16px;
    height: 16px;
  }
`;

export const PrioritySubtitle = styled.p`
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #718096;
  margin-left: 32px;
`;

export const ShowingActionsContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-left: 32px;
`;

export const ShowingActionsLabel = styled.p`
  font-size: 14px;
  font-weight: 400;
  line-height: 21px;
  color: #718096;
  margin: 0;
`;

export const ShowingActionsOrderTitle = styled.p`
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #303F9F;
  margin: 0;
  word-wrap: break-word;
`;

export const ClearFilterButton = styled.button`
  padding: 4px 16px;
  background: white;
  border-radius: 4px;
  outline: 1px solid #E2E8F0;
  outline-offset: -1px;
  color: #303F9F;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  flex-shrink: 0;
  border: none;

  &:hover {
    background: #F7FAFC;
  }
`;

export const Badge = styled.div`
  padding: 6px 8px;
  background: #EFF3F8;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: #1A202C;
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const FilterTabsContainer = styled.div`
  padding: 0 16px 20px;
  flex-shrink: 0;
`;

export const FilterButtonGroup = styled.div`
  display: inline-flex;
  border: 1px solid #CBD5E0;
  border-radius: 8px;
  overflow: hidden;
  isolation: isolate;
`;

export const FilterButton = styled.button`
  height: 32px;
  padding: 0 12px;
  font-size: 14px;
  font-weight: ${({ $active }) => ($active ? 600 : 500)};
  line-height: 20px;
  color: #3D4759;
  background: ${({ $active }) => ($active ? '#EFF3F8' : '#FFFFFF')};
  border: none;
  border-right: 1px solid #CBD5E0;
  cursor: pointer;

  &:last-child {
    border-right: none;
  }

  &:hover {
    background: ${({ $active }) => ($active ? '#EFF3F8' : '#F7FAFC')};
  }
`;

export const ActionTypeBadge = styled.div`
  padding: 6px 8px;
  background: #EFF3F8;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: #1A202C;
`;

export const PriorityLevelBadge = styled.div`
  padding: 6px 8px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
`;

export const ActionsList = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 0 16px;
  padding-top: 20px;
  display: flex;
  flex-direction: column;
  min-height: 0;

  scrollbar-width: thin;
  scrollbar-color: #CBD5E0 transparent;

  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: #CBD5E0;
    border-radius: 4px;
  }
`;

export const ActionItem = styled.div`
  padding: 20px 16px;
  border-bottom: 1px solid #E2E8F0;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const ActionItemHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
`;

export const BadgesContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const PriorityBadge = styled.div`
  padding: 6px 8px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
`;

export const CategoryBadge = styled.div`
  padding: 6px 8px;
  background: #EFF3F8;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: #1A202C;
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const ViewDetailsLink = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }
`;

export const ViewDetailsText = styled.span`
  color: #303F9F;
  font-size: 14px;
  font-weight: 500;
  line-height: 20px;
`;

export const ActionTitle = styled.p`
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: #1A202C;
  margin: 0;
`;

export const ActionDescription = styled.p`
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #718096;
  margin: 0;
`;

export const ActionContentBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const ActionOrderRef = styled.p`
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #718096;
  margin: 0;
`;

export const EmptyStateContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 200px;
  padding: 24px;
`;
