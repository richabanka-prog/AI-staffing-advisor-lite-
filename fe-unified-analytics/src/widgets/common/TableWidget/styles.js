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
  overflow: ${(props) => (props.showAllEntries ? "visible" : "auto")};
  flex: 1;
`;
export const Header = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;

  ${DropdownContainer} {
    z-index: 4;
  }
`;
export const Subtitle = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #718096;
`;
export const TitleSubtitleContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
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
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow: ${(props) => (props.showAllEntries ? "visible" : "auto")};
`;
export const TableContainer = styled.div`
  background: #ffffff;
  border: 1px solid #e8eaee;
  border-top: none;
  flex: 1;
  min-height: 0;
  height: ${(props) => (props.tableHeight ? "auto" : "100%")};
  max-height: ${(props) => props?.tableHeight};
  overflow: ${(props) => (props.showAllEntries ? "visible" : "auto")};

  ${EmptyContainer} {
    width: 100%;
    min-height: ${(props) => (props?.tableHeight ? props?.tableHeight : "65vh")};
    max-height: ${(props) => (props?.tableHeight ? props?.tableHeight : "65vh")};
    height: ${(props) => props?.tableHeight || "65vh"};
  }
`;
export const RightAlign = styled.div`
  text-align: right;
`;
export const PaginationContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 0.6rem;
  justify-self: flex-end;
`;
export const Note = styled.p`
  font-size: 0.8rem;
  font-weight: 400;
  color: #6a7185;
`;
