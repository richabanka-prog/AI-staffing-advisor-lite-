import styled from "styled-components";

export const TopHealthContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  flex: 1;
  height: 100%;
  border-radius: 12px;
  overflow: hidden;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  border-bottom: 1px solid #e2e8f0;
`;

export const TabsContainer = styled.div`
  display: flex;
  gap: 32px;
  flex: 1;
  width: 100%;
  padding: 0 24px;
`;

export const Tab = styled.button`
  font-size: 14px;
  line-height: 20px;
  padding: 16px 0;
  border: none;
  background: none;
  cursor: pointer;
  color: ${(props) => (props.isActive ? "#303F9F" : "#3D4759")};
  font-weight: ${(props) => (props.isActive ? "600" : "400")};
  border-bottom: ${(props) => (props.isActive ? "2px solid #303F9F" : "2px solid transparent")};
  white-space: nowrap;
  transition:
    color 0.2s,
    border-bottom-color 0.2s;
`;

export const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  flex: 1;
  padding: 16px 24px 0 24px;
  min-height: 0;
`;

export const SegmentedFilterContainer = styled.div`
  display: flex;
  border: 1px solid #cbd5e0;
  border-radius: 8px;
  overflow: hidden;
  height: 32px;
  flex-shrink: 0;
  width: fit-content;
`;

export const SegmentedFilterButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 16px;
  height: 32px;
  font-size: 14px;
  line-height: 20px;
  border: none;
  cursor: pointer;
  white-space: nowrap;
  background: ${(props) => (props.isActive ? "#EFF3F8" : "#FFFFFF")};
  color: #3d4759;
  font-weight: ${(props) => (props.isActive ? "600" : "500")};

  &:not(:first-child) {
    border-left: 1px solid #cbd5e0;
  }
`;

export const CardList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
  overflow-y: auto;
  padding-bottom: 16px;
`;

export const Card = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  padding: 16px;
  cursor: pointer;
  flex-shrink: 0;

  &:hover {
    border-color: #cbd5e0;
    box-shadow: 0 2px 8px rgba(16, 30, 54, 0.06);
  }
`;

export const CardTopSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
`;

export const CardTitleRow = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
`;

export const CardTitle = styled.div`
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: #1a202c;
  text-transform: capitalize;
  white-space: break-spaces;
  word-break: break-word;
`;

export const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 6px 8px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
  background: ${({ bgColor }) => bgColor || "#EFF3F8"};
  color: ${({ color }) => color || "#3D4759"};
`;

export const MetricsRow = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
`;

export const MetricItem = styled.div`
  display: flex;
  flex: 1;
  gap: 4px;
  align-items: center;

  img {
    width: 16px;
    height: 16px;
  }
`;

export const MetricValue = styled.span`
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #3d4759;
  white-space: nowrap;
`;

export const ExplanationPanel = styled.div`
  background: #f7fafc;
  border-radius: 4px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  box-sizing: border-box;
`;

export const ExplanationLine = styled.div`
  display: flex;
  gap: 4px;
  align-items: flex-start;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #3d4759;

  & > span {
    flex: 1;
    min-width: 0;
  }
`;
