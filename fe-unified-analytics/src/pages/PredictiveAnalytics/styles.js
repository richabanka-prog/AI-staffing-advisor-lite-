import styled from "styled-components";

import { SubheaderContainer } from "../../components/common/Subheader/styles";

export const PredictiveAnalyticsContainer = styled.div`
  width: 100%;
  height: 100vh;
  // overflow-y: auto;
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

export const SettingsButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 4px;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  cursor: pointer;
  color: #303f9f;
  white-space: nowrap;

  &:hover {
    background: #f7fafc;
  }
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

export const ModelAccuracyBadge = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 20px;
  border: 1px solid #e2e8f0;
  background: linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%);
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  color: #166534;
  white-space: nowrap;
  transition: all 0.2s ease;

  &:hover {
    background: linear-gradient(135deg, #dcfce7 0%, #d1fae5 100%);
    border-color: #86efac;
    box-shadow: 0 2px 8px rgba(22, 101, 52, 0.15);
  }
`;
