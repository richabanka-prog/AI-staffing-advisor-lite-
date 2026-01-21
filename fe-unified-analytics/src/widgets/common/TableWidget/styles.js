import styled from "styled-components";
import { EmptyContainer } from "../../../components/common/DataTable/styles";
import { DropdownContainer } from "../../../components/common/Dropdown/styles";

export const TableWidgetContainer = styled.div`
  background: #ffffff;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding: 1rem 1.5rem;
  height: 100%;
  overflow: ${props => props.showAllEntries ? "visible" : "auto"};
  flex: 1;
`;
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  ${DropdownContainer} {
    z-index: 4;
  }
`;
export const TitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const FiltersContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;
export const Body = styled.div`
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow: ${props => props.showAllEntries ? "visible" : "auto"};
`
export const TableContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e8eaee;
  border-top: none;
  flex: 1;
  height: 100%;
  overflow: ${props => props.showAllEntries ? "visible" : "auto"};

  ${EmptyContainer} {
    width: 100%;
  }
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
