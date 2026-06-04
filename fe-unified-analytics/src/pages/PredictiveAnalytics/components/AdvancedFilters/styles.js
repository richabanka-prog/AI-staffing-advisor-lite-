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

  /* Chip value is title-cased in JS (titleCaseChipValue) to match the dropdown; this keeps
     the dropdown-side capitalize for the option list. */
  ${Text} {
    text-transform: capitalize;
  }

  /* Chip hover tooltip (shared dark Tooltip's Box) — restyle to the white look used across
     PA, scoped here so other products keep the default dark tooltip. The arrow color comes
     from an inline --arrowColor on the Box (defaults to dark), so override the arrow's
     border-color directly for the bottom placement the chip uses. */
  ${Box} {
    text-transform: capitalize;
    background-color: #ffffff;
    color: #3d4759;
    border: 1px solid #e2e8f0;
    box-shadow: 0px 4px 12px rgba(15, 23, 42, 0.1);

    &.box-bottom::after {
      border-color: transparent transparent #ffffff transparent;
    }
  }
`;
export const FilterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  position: relative;
  flex-wrap: wrap;
  width: 100%;
`;
export const MoreFilter = styled.span`
  font-size: 1rem;
  font-weight: 500;
  color: #283593;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};
  padding: 0.5rem 0.8rem;
  border-radius: 0.4rem;
  background-color: ${(props) => (props.active ? "#EBEDFF" : "initial")};
  white-space: nowrap;

  &:hover {
    background: #ebedff;
  }
`;
export const ClearFilters = styled.div`
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  padding: 0.5rem 0.8rem;
  color: #c62828;
  white-space: nowrap;

  &:hover {
    border-radius: 0.4rem;
    background-color: #ebedff;
  }
`;

export const Sections = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 12rem;
  width: max-content;
  background-color: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 0.4rem;
  padding: 1rem 0;
`;
