import styled from "styled-components";
import { ThContainer } from "../../../components/common/Th/styles";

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
export const Note = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #3D4759;
`;
export const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  padding: 0 0.6rem;
  justify-self: flex-end;
`
