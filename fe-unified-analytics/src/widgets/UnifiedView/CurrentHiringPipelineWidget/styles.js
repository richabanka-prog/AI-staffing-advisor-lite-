import styled, { css } from "styled-components";
import { DEVICE_SIZES_PX } from "../../../constants/AppConstants";

export const CurrentHiringPipelineWidgetContainer = styled.div`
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

  ${(props) =>
    !!props.screenWidth &&
    props.screenWidth < DEVICE_SIZES_PX.MOBILE &&
    css`
      display: block;
      margin-bottom: 0.5rem;
    `}
`;
export const TableContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e8eaee;
  flex: 1;
  height: 100%;
  width: 100%;
  overflow: auto;

  table {
    border: none;
  }

  th {
    background-color: #FFFFFF !important;
    border: none !important;
  }

  th > div {
      color: #3D4759;
      font-size: 0.9rem;
      font-weight: 400;
    }

  td {
    border: none !important;
  }

  td:first-child, th:first-child {
    background-color: #EFF3F8 !important;
    color: #1A202C !important;
    font-weight: 600 !important;
    font-size: 0.9rem !important;
    white-space: nowrap;
  }

  th:first-child > div {
    color: #1A202C !important;
    font-weight: 600 !important;
    font-size: 0.9rem !important;
    white-space: nowrap;
  }
`;
export const RightAlign = styled.div`
  text-align: right;
  flex: 1;
`;
export const StatsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
`
export const Stat = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
`
export const StatsTitle = styled.h3`
  color: #718096;
  font-size: 0.9rem;
  font-weight: 400;
`
export const StatsValue = styled.p`
  color: #3D4759;
  font-size: 1.5rem;
  font-weight: 700;
`
export const EmptyContainer = styled.div`
  width: 100%;
  height: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;
