import styled from "styled-components";
import { SearchBoxContainer } from "../../components/common/SearchBox/styles";

export const SchedulesContainer = styled.div`
  background-color: #ffffff;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  height: calc(100vh - 3.5rem);

  .Schedule_report {
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;
export const LoaderContainer = styled.div`
  min-height: 80vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
`;
export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  img {
    cursor: pointer;
    height: 0.8rem;
    width: 0.8rem;
  }
`;
export const TitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
`;
export const Title = styled.h3`
  color: #161e2e;
  font-size: 1.2rem;
  font-weight: 600;
`;
export const Subtitle = styled.div`
  color: #6a7185;
  font-weight: 400;
  font-size: 0.8rem;
`;
export const Body = styled.div`
  padding-bottom: 1rem;
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow-x: auto;

  ${SearchBoxContainer} {
    min-width: 30vw;
  }

  .ScheduleTable {
    flex: 1;
  }

  th,
  td,
  table {
    border: none !important;
  }

  td {
    border-top: 1px solid #edf2f7 !important;
    border-bottom: 1px solid #edf2f7 !important;
  }

  table {
    border-bottom: 1px solid #edf2f7 !important;
  }
`;
export const FilterContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;
export const PaginationContainer = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 0 0.6rem;
  justify-self: flex-end;
  align-self: flex-end;
`;
export const ReportName = styled.p`
  color: #161e2e;
  font-size: 0.9rem;
  font-weight: 400;
`;
export const ReportType = styled.p`
  color: #6b7280;
  font-size: 0.8rem;
  font-weight: 400;
`;
export const TableText = styled.p`
  color: #3d4759;
  font-size: 0.9rem;
  font-weight: 400;
`;
