import styled from "styled-components";
import { ThContainer } from "../../../components/common/Th/styles";
import { EmptyContainer } from "../../../components/common/DataTable/styles";

export const TopCompetitorWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1rem 1.5rem;
  height: 100%;
  overflow: auto;
  flex: 1;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
`;
export const FiltersContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;
export const TableContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e8eaee;
  border-top: none;
  flex: 1;
  overflow: auto;
  border-top: none;
  min-height: 320px;
  max-height: 40vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-width: 0;

  ${EmptyContainer} {
    width: 100%;
    height: 100%;
    min-height: 350px;
  }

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
export const Note = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #3d4759;
`;
export const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 0 0.6rem;
  justify-self: flex-end;
`;
