import styled from "styled-components";
import {
  ProgressBarListContainer,
} from "../../../../../widgets/PredictiveAnalytics/detailedInsights/ClickableProgressBarList/styles";

export const OverviewContainer = styled.div`
  display: flex;
  gap: 1rem;
  flex: 1;
  flex-direction: column;
`;
export const OverviewWrapper = styled.div`
  display: flex;
  gap: 1rem;
  flex: ${(props) => (props.fullRow ? "0" : "1")};
  flex-direction: ${(props) => (props.fullRow ? "column" : "row")};
`;
export const EmptyContainer = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  height: 100%;
  min-height: 60vh;
`;
export const WidgetContainer = styled.div`
  flex: ${(props) => (props.fullRow ? "0" : "2")};
`;
export const Sections = styled.div`
  flex: ${(props) => (props.fullRow ? "0" : "1")};
  display: flex;
  gap: 1rem;
  flex-direction: ${(props) => (props.fullRow ? "row" : "column")};
`;

export const Section = styled.div`
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  border: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  gap: 32px;
  max-height: calc(60vh - 0.5rem);
  flex: 1;
  min-width: 220px;

  @media (max-width: 1300px) {
    max-height: calc(62vh);
  }

`;

export const SectionHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;
export const Subtitle = styled.div`
  font-size: 12px;
  font-weight: 400;
  color: #718096;
`;
export const SectionBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0;
  flex: 1;
  overflow: hidden;

  ${ProgressBarListContainer} {
    max-height: 100%;
    overflow: auto;
    padding-right: 1rem;
  }
`;
export const ChartContainer = styled.div``;

export const TabsContainer = styled.div`
  display: flex;
  align-items: stretch;
  background: #ffffff;
  border: 1px solid #cbd5e0;
  border-radius: 8px;
  overflow: hidden;
  width: max-content;
  height: 32px;
`;

export const Tab = styled.button`
  height: 32px;
  padding: 0 16px;
  font-size: 14px;
  line-height: 20px;
  font-weight: ${(props) => (props.active ? 600 : 500)};
  color: #3d4759;
  background: ${(props) => (props.active ? "#eff3f8" : "#ffffff")};
  border: none;
  border-right: 1px solid #cbd5e0;
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;

  &:last-child {
    border-right: none;
  }

  &:hover {
    background: ${(props) => (props.active ? "#eff3f8" : "#f8fafc")};
  }
`;
