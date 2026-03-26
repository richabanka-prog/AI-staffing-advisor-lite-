import styled from "styled-components";

export const StatListWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  height: 100%;
  border-radius: 12px;
  border: 1px solid #e2e6f1;
  overflow: hidden;
`;

export const Header = styled.div`
  padding: 12px 24px;
  border-bottom: 1px solid #e2e6f1;
  // border-top-left-radius: 12px;
  // border-top-right-radius: 12px;
`;

export const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 0;
`;

export const StatsContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 0;
  align-items: stretch;
  flex: 1;
`;

export const Insight = styled.p`
  font-size: 14px;
  color: #718096;
  font-weight: 400;
  padding: 16px 24px;
  margin: 0;
`;
