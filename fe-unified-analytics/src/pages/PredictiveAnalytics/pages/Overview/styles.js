import styled from "styled-components";

export const OverviewContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1;
  height: calc(100% - 5rem);
  overflow-y: auto;
  padding-top: 1rem;
  scrollbar-width: thin;
  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-thumb {
    background-color: rgba(0, 0, 0, 0.2);
    border-radius: 4px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
`;
export const ContentContainer = styled.div`
  display: flex;
  gap: 1.5rem;
  /* Match the Analytics tab's bottom buffer so the last widgets aren't clipped
     on the default (unscrolled) view. */
  padding-bottom: 64px;
  flex: 1;
`;
export const EmptyContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  height: 100%;
`;
export const Col0 = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 3;
  height: 100%;
`;
export const Col1 = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 2;
  height: 100%;
`;
export const FirstRow = styled.div`
  display: flex;
  gap: 1.5rem;
`;
export const FirstRowCol0 = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 3;
`;
export const FirstRowCol1 = styled.div`
  flex: 2;
`;
export const FirstRow00 = styled.div`
  display: flex;
  gap: 1.5rem;
`;
export const Row = styled.div`
  display: flex;
  gap: 1.5rem;

  & > * {
    width: 100%;
    min-height: 350px;
    /* height: 100%; */
  }
`;

export const SkeletonContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  border-radius: 12px;
  overflow: hidden;
  background-color: #ffffff;
  min-height: 350px;
`;
export const LoadingContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 12px;
  background-color: #ffffff;
`;
export const TALeadViewContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 1;
  width: 100%;
`;

export const HealthTabsCard = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  min-height: 500px;
  overflow: hidden;
`;

export const HealthTabsHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e2e8f0;
  padding: 0 24px;
`;

export const HealthTabsTabGroup = styled.div`
  display: flex;
  gap: 1.5rem;
`;

export const HealthTabsAnalyticsLink = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: transparent;
  border: none;
  cursor: pointer;
  color: #303f9f;
  font-size: 14px;
  font-weight: 500;
  font-family: inherit;
  padding: 0;
  white-space: nowrap;
  flex-shrink: 0;

  &:hover {
    opacity: 0.8;
  }
`;

export const HealthTab = styled.button`
  font-size: 14px;
  padding: 16px 0;
  border: none;
  background: none;
  cursor: pointer;
  color: ${(props) => (props.isActive ? "#303F9F" : "#3D4759")};
  font-weight: ${(props) => (props.isActive ? "600" : "400")};
  border-bottom: ${(props) => (props.isActive ? "2px solid #303F9F" : "2px solid transparent")};
  transition:
    color 0.2s,
    border-bottom-color 0.2s;

  &:hover {
    color: #303f9f;
  }
`;

export const HealthTabContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

export const ColumnsWrapper = styled.div`
  display: flex;
  gap: 1.5rem;
  align-items: stretch;
`;

export const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 3;
  min-width: 0;
`;

export const RightColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  flex: 2;
  min-width: 0;
`;
