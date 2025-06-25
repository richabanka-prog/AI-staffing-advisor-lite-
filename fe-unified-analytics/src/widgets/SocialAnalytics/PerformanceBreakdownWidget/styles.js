import styled from "styled-components";
import { ThContainer } from "../../../components/common/Th/styles";
import { DropdownContainer } from "../../../components/common/Dropdown/styles";

export const PerformanceBreakdownWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1rem;
  height: 100%;
  overflow: auto;
  flex: 1;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;

  ${DropdownContainer} {
    z-index: 2;
  }
`;
export const TableContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e8eaee;
  border-top: none;
  flex: 1;
  height: 100%;
  overflow: auto;
  border-top: none;

  ${ThContainer} {
    padding: 0.6rem 1rem;
  }
`;
export const RightAlign = styled.div`
  text-align: right;
  flex: 1;
`;
export const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 0.6rem;
`;
export const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 0 0.6rem;
  justify-self: flex-end;
`
export const CampaignNameContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 1rem;
  position: relative;
`;

export const CampaignName = styled.span`
   overflow: hidden;
   color: #3D5AFE;
   text-overflow: ellipsis;
   white-space: nowrap;
   font-size: 14px;
   font-style: normal;
   font-weight: 500;
   line-height: 20px;
`;
