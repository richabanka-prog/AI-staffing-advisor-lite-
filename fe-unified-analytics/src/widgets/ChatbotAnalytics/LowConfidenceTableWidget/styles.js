import styled from "styled-components";
import { ThContainer } from "../../../components/common/Th/styles";
import { DropdownContainer } from "../../../components/common/Dropdown/styles";

export const LowConfidenceTableWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1rem;
  height: 100%;
  overflow: auto;
  flex: 1;
  border-radius: 8px;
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
    z-index: 4;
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
    padding: 0.6rem 0.5rem 0.6rem 1rem;
  }
`;
export const RightAlign = styled.div`
  text-align: right;
  flex: 1;
`;
export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;
export const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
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
export const Note = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #6A7185;
`
export const ColumnTitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;