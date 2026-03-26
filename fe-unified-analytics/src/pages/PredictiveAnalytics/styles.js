import styled from "styled-components";

import { SubheaderContainer } from "../../components/common/Subheader/styles";

export const PredictiveAnalyticsContainer = styled.div`
  width: 100%;
  height: calc(100vh - 110px);
  padding: 2rem;
  padding-bottom: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  ${SubheaderContainer} {
    border-bottom: none;
    padding-bottom: 0;
  }
`;

export const TabsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #e2e8f0;
`;

export const TabsWrapper = styled.div`
  display: flex;
  gap: 1rem;
`;

export const Tab = styled.button`
  font-size: 14px;
  padding: 0.5rem 0;
  border: none;
  background: none;
  cursor: pointer;
  color: ${(props) => (props.isActive ? "#303F9F" : "#3D4759")};
  font-weight: ${(props) => (props.isActive ? "600" : "400")};
  border-bottom: ${(props) => (props.isActive ? "2px solid #303F9F" : "none")};
`;

export const SettingPersonaWrapper = styled.div`
  display: flex;
  gap: 1rem;
`;

export const Body = styled.div`
  height: 100%;
  flex: 1;
  /* overflow: auto; */
  /* padding-top: 1rem; */
`;

export const WidgetLabelText = styled.p`
  color: #718096;
  font-size: 14px;
  font-weight: 500;
  text-transform: capitalize;
  font-family: "San Francisco";
`;

export const EmptyContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
`;
