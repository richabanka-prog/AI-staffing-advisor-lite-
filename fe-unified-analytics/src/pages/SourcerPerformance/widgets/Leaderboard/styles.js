import styled, { css } from "styled-components";
import { PerformanceFiltersContainer } from "./Filters/styles";

export const SimpleTableWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 0.8rem 1rem;
  height: 100%;
  overflow: auto;
  flex: 1;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const InfoBox = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #E3F2FD66;
  border-radius: 8px;
  padding: 0.8rem 1rem;
  border: 1px solid #90CAF9;
`;
export const InfoText = styled.p`
  font-size: 14px;
  font-weight: 400;
  color: #6B7280;
`;
export const TableContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e8eaee;
  border-top: none;
  flex: 1;
  height: 100%;
  /* overflow: auto; */
  border-top: none;
`;
export const RightAlign = styled.div`
  text-align: right;
  flex: 1;
`;
export const PaginationContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0 0.6rem;
  justify-self: flex-end;
`
