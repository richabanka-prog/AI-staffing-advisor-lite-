import styled from "styled-components";

export const SettingsContainer = styled.div`
  padding: 24px;
  background-color: #f8f9fa;
  min-height: 100vh;
`;

export const SettingsCard = styled.div`
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  padding: 24px;
  margin-bottom: 24px;
`;

export const SettingsHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`;

export const SettingsTitle = styled.h2`
  font-size: 18px;
  font-weight: 600;
  color: #1a202c;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const SettingsDescription = styled.p`
  font-size: 14px;
  color: #718096;
  margin: 0 0 24px 0;
  line-height: 1.5;
`;

export const CollapseButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  color: #718096;
  
  &:hover {
    background-color: #f7fafc;
  }
`; 