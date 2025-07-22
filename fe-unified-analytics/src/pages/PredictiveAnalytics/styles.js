import styled from "styled-components";

export const PredictiveAnalyticsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  overflow-x: hidden;
  overflow-y: auto;
  height: 100%;
  padding: 2rem;
  padding-bottom: 0;
`;

export const FiltersContainer = styled.div`
  display: flex;
`

export const TabsContainer = styled.div`
  display: flex;
  gap: 1rem;
  border-bottom: 1px solid #E2E8F0;
  margin-bottom: 1rem;
`;

export const Tab = styled.button`
  font-size: 14px;
  padding: 0.5rem 0;
  border: none;
  background: none;
  cursor: pointer;
  color: ${props => props.isActive ? '#303F9F' : '#3D4759'};
  font-weight: ${props => props.isActive ? '600' : '400'};
  border-bottom: ${props => props.isActive ? '2px solid #303F9F' : 'none'};
`;