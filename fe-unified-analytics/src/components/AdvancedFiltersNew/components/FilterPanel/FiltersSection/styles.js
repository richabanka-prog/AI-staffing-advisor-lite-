import styled from "styled-components";
import { SearchBoxContainer } from "../../../../common/SearchBox/styles";

const Section = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
`;

export const FiltersSection = styled(Section)`
  width: 15rem;
  min-width: 15rem;
  max-width: 15rem;
`;

export const FiltersSectionContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  border-right: 1px solid #e5e7eb;
  padding-top: 0.5rem;
`;

export const SectionHeader = styled.div`
  font-size: 14px;
  font-weight: 600;
  color: #718096;
  padding: 0.75rem 1.5rem;
  border-bottom: 1px solid #e2e8f0;
`;

export const FilterOnSearchWrap = styled.div`
  padding: 0 0.75rem;
  margin-bottom: 0.5rem;
  ${SearchBoxContainer} {
    border-radius: 0.25rem;
  }
`;

export const FilterList = styled.div`
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0 0.75rem;
  min-height: 16rem;
  max-height: 16rem;
  overflow: auto;
`;

export const EmptyFilters = styled.div`
  padding: 1.5rem 0.75rem;
  font-size: 0.875rem;
  color: #9ca3af;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-height: 16rem;
`;

export const FilterListItem = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0.5rem 0.75rem;
  text-align: left;
  font-size: 0.9rem;
  font-weight: 500;
  color: #252f3f;
  background-color: ${({ active }) => (active ? "#EFF3F8" : "transparent")};
  border: none;
  border-radius: 0.3rem;
  cursor: pointer;
  min-width: 0;

  &:hover {
    background-color: ${({ active }) => (active ? "#EFF3F8" : "#f9fafb")};
  }

  span {
    flex: 1 1 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    min-width: 0;
  }
`;

export const FilterListItemTitleContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

export const OptionsSelectedCountCell = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 0.3rem;
  background-color: #e8eaf6;
  padding: 0.25rem 0.5rem;
  color: #303f9f;
  font-size: 10px;
  font-weight: 600;
  line-height: 16px;
`;
