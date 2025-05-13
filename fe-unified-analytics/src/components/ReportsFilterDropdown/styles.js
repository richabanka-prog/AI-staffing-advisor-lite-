import styled from "styled-components";

export const ReportsFilterDropdownContainer = styled.div`
  position: absolute;
  left: -50%;
  top:30px;
  width: 100%;
  height: 20rem;
  width: 21rem;
  background-color: #ffffff;
  z-index: 2;
  border-radius: 8px;
  border: 1px solid #E2E8F0;
  box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.06), 0px 1px 3px 0px rgba(0, 0, 0, 0.10);
`;

export const ReportsFilterDropdownText = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: #303F9F;
`;

export const ReportsTabsContainer = styled.div`
  display: flex;
  gap: 8px;
  padding: 8px;
  width: 100%;
  overflow-x: auto; 
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const ReportsTab = styled.div`
  padding: 2px 12px;
  border-radius: 100px;
  border: ${props => props.isActive ? "1px solid #303F9F" : "1px solid #CBD5E0"};
  color: ${props => props.isActive ? "#303F9F" : "#3D4759"};
  background-color: ${props => props.isActive ? "#E8EAF6" : "transparent"};
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  cursor: pointer;
  &:hover {
    background-color: #F7FAFC;
  }
  min-width: fit-content;
  height: 24px;
`;

export const ReportsFilterDropdownContent = styled.div`
  padding: 0 4px;
  width: 100%;
  height: 100%;
  overflow-y: auto;
  height: 15rem;
`; 

export const ReportsSectionContainer = styled.div`
  width: 100%;
`;

export const ReportsSectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 0 0 0;
`;

export const ReportsSectionHeaderTitle = styled.span`
  font-size: 12px;
  font-weight: 400;
  color: #A0AEC0;
  line-height: 18px;
  padding-left: 8px;
  min-width: fit-content;
`;

export const ReportsSectionContent = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ReportsSectionItem = styled.div`
  padding: 8px;
  font-size: 14px;
  font-weight: 400;
  color: #3D4759;
  line-height: 20px;

  &:hover {
    background-color: #F7FAFC;
  }
`;

export const StraightLineDivider = styled.div`
  width: 100%;
  height: 1px;
  background-color: #E2E8F0;
`;
