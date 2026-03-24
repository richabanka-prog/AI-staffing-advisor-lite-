import styled from "styled-components";

export const TimeProbabilityWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  height: 100%;
  border-radius: 10px;
  overflow: hidden;
`;

export const Divider = styled.div`
  width: 1px;
  height: 100%;
  background-color: #e2e8f0;
`;

export const Header = styled.div`
  padding: 12px 24px;
  border-bottom: 1px solid #e2e6f1;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
`;

export const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 0px 24px;
`;

export const StatsContainer = styled.div`
  display: flex;
  flex-direction: row;
  width: 100%;
  gap: 24px;
  height: 100%;
`;
