import styled from "styled-components";
import { EmptyContainer } from "../../../components/common/DataTable/styles";
import { ThContainer } from "../../../components/common/Th/styles";

export const PerformanceMetricsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  width: 100%;
  flex: 1;
  background: #ffffff;
  padding: 1rem 1.5rem;
`;
export const Header = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  .Table-dropdown {
    z-index: 2;
  }
`;
export const SubHeaderContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  gap: 0.8rem;
`;
export const DownloadContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.8rem;
`;
export const Body = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;

  .Table__right-align {
    text-align: right;
    white-space: nowrap;
  }
  .Table__left-align {
    text-align: left;
    white-space: nowrap;
  }
`;
export const TableContainer = styled.div`
  border: 1px solid #edf2f7;
  border-top: none;
  flex: 1;
  min-height: 320px;
  max-height: 50vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-width: 0;
  position: relative;
  z-index: 1;
  isolation: isolate;

  ${ThContainer} {
    white-space: nowrap;
  }

  ${EmptyContainer} {
    min-height: 40vh;
  }
`;
export const PaginationContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  border: 1px solid #edf2f7;
`;
export const ProjectedSpend = styled.div`
  color: #374151;
  font-weight: 400;
  font-size: 0.9rem;
  word-break: keep-all;
  display: flex;
  flex-direction: column;
`;
export const Pacing = styled.span`
  font-size: 12px;
  color: ${(props) => props.color};
`;
export const Note = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #6A7185;
`
export const BudgetUtilization = styled.p`
  color: ${(props) => (props.value > 100 ? "#C62828" : "#3D4759")};
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
`;

export const SpendValue = styled.p`
  color: #1A202C;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
`;

export const TableHeaderTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  text-align: ${(props) => props.align || "right"};
`;

export const TableHeaderTitleText = styled.div`
  font-size: 14px;
  font-weight: 600;
`;

export const TableHeaderSubText = styled.div`
  color: var(--gray-text-04, #3D4759);
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
`;
