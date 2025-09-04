import styled from "styled-components";
import { OptionText } from "../../../../components/common/SearchFilter/styles";
import { Text } from "../../../../components/common/FilterLabel/styles";
import { Box } from "../../../../components/common/Tooltip/styles";

export const AdvancedFilterContainer = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  position: relative;

  .SearchFilter {
    position: absolute;
    top: 130%;
    min-width: 12rem;
    z-index: 5;
  }

  .FilterIcon {
    padding-top: 0.6rem;
  }

  ${OptionText} {
    text-transform: capitalize;
  }

  ${Text} {
    text-transform: capitalize;
  }

  ${Box} {
    text-transform: capitalize;
  }
`
export const FilterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;
  flex-wrap: wrap;
  width: 100%;
`
export const MoreFilter = styled.span`
  font-size: 1rem;
  font-weight: 500;
  color: #283593;
  cursor: ${props => props.disabled ? "not-allowed" : "pointer"};
  padding: 0.5rem 0.8rem;
  border-radius: 0.4rem;
  background-color: ${props => props.active ? "#EBEDFF" : "initial"};
  white-space: nowrap;

  &:hover {
    background: #EBEDFF;
  }
`
export const ClearFilters = styled.div`
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  padding: 0.5rem 0.8rem;
  color: #C62828;
  white-space: nowrap;

  &:hover {
    border-radius: 0.4rem;
    background-color: #EBEDFF;
  }
`

export const Sections = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  /* position: absolute;
  top: 130%; */
  min-width: 12rem;
  width: max-content;
  /* z-index: 12; */
  background-color: #fff;
  border: 1px solid #E2E8F0;
  border-radius: 0.4rem;
  padding: 1rem 0;
  /* max-height: 20rem; */
  /* overflow-y: auto; */
`