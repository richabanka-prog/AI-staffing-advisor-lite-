import styled from "styled-components";
import { ButtonContainer as BC } from "../../components/common/Button/styles";

export const ReportsContainer = styled.div`
  height: calc(100vh - 3.5rem);
  display: flex;
  flex-direction: column;
  .ColumnSelectionModal {
    display: flex;
    justify-content: center;
    align-items: center;
  }
`;
export const FilterContainer = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
`;
export const LeftFilters = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  .AdvancedFilters_Reports {
    padding: 0.2rem 0.3rem;
  }

  .SearchFilter {
    top: 2.5rem !important;
  }

  .ExtendedFilter {
    top: 2.5rem !important;
  }

  .Multiselect {
    top: 4rem !important;
  }
`;
export const RightFilters = styled.div`
  display: flex;
  gap: 0.5rem;
  flex-shrink: 0;
  align-items: stretch;

  .Report__button {
    padding: 0.5rem 0.8rem;
  }
`;
export const FiltersContainer = styled.div`
  display: flex;
  align-items: stretch;
  gap: 0.5rem;

  .Report__button {
    padding: 0.5rem 0.8rem;
    align-self: center;
  }

  .Report__button_dropdown {
    padding: 0.8rem 0.8rem !important;
  }
`;
export const MoreFilter = styled.span`
  font-size: 1rem;
  font-weight: 500;
  color: #283593;
  cursor: pointer;
  position: relative;

  .SearchFilter {
    position: absolute;
    top: 0;
    left: 0;
    max-width: 10rem;
  }
`;
export const SelectColumnButton = styled.button`
  background-color: #ffffff;
  border: 1px solid #d0d5dd;
  box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
  border-radius: 0.3rem;
  padding: 0.6rem 0.7rem;
  color: #374151;
  font-weight: 500;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.9rem;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "pointer")};

  &:hover {
    box-shadow: 0 2px 5px 0 rgba(0, 0, 0, 0.26);
    transition: box-shadow 0.3s;
    transform: scale(${(props) => (props.disabled ? "1" : "1.02")});
  }
`;
export const Content = styled.div`
  padding: 2rem;
  padding-bottom: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  flex: 1;
  overflow: auto;
`;
export const WidgetContainer = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  background: ${(props) => (!props.isLoading ? "#FFF" : "transparent")};
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  position: relative;
  overflow: hidden;
  padding: ${(props) => (!props.isLoading ? "24px" : "0")};
`;
export const WidgetHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px;
  position: sticky;
  top: 0;
`;
export const TabContainer = styled.div`
  display: flex;
  /* justify-content: space-between; */
  background-color: #ffffff;
  align-items: center;

  a {
    text-decoration: none;
  }
`;
export const DownloadContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex: 0 0 3rem;
  gap: 1rem;

  @keyframes rotate {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  ${BC} > img {
    width: 8px;
    height: 13px;
  }

  .loading-svg {
    img {
      animation: rotate 3s linear infinite;
      width: 16px;
      height: 16px;
    }
  }
`;

export const ButtonContainer = styled.div`
  display: flex;
  gap: 0.05rem;
  position: relative;

  .Report__button {
    padding: 0.5rem 0.8rem;
    justify-content: center;
    white-space: nowrap;
  }

  .Report__button_dropdown-arrow {
    img {
      filter: invert(1);
    }
  }
`;

export const ButtonsDropdownContainer = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  justify-content: center;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 0.1rem;

  .Report__button {
    padding: 0.5rem 0.8rem;
    justify-content: center;
    white-space: nowrap;
    width: 100%;
  }
`;

export const TabDropdownContainer = styled.div`
  display: none;
`;

export const Arrow = styled.div`
  position: absolute;
  top: -0.7rem;
  right: -1px;
  width: 0;
  height: 0;
  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-top: 10px solid #e2e8f0;
  transform: rotateZ(180deg);
`;

export const TabDropdownButton = styled.button`
  width: 100%;
  padding: 1rem;
  border: none;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const TabDropdownButtonText = styled.span`
  color: var(--Neutral-800, #373f50);
  font-size: 1rem;
  font-style: normal;
  font-weight: 500;
`;

export const TabListContainer = styled.div`
  padding-top: 10%;
  padding-bottom: 10%;
`;
export const TabList = styled.div``;
export const TabListItem = styled.div`
  padding: 10px 8px;
  display: flex;
  justify-content: space-between;
  color: ${(props) =>
    props.isSelected
      ? "var(--Indigo-700, #303F9F)"
      : props.isDisabled
        ? "var(--Neutral-500, #929AAF)"
        : "#374151"};
  cursor: ${(props) => (props.isDisabled ? "not-allowed" : "pointer")};
`;

export const InfoContainer = styled.div`
  border: 1px solid #e2e8f0;
  border-radius: 0.5rem;
  color: #252f3f;
  font-weight: 400;
  font-size: 0.8rem;
  line-height: 1.5rem;
  position: absolute;
  padding: 1rem 1.2rem;
  z-index: 2;
  background-color: #ffffff;
  left: -3rem;
  width: 15rem;
  bottom: 2rem;
`;

export const TabListItemTitleContainer = styled.div`
  display: flex;
`;

export const IconContainer = styled.span`
  position: relative;
`;

export const SelectMoreButtonContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  position: relative;
  background: #fff;
  height: 100%;
  padding: 0 0.75rem;
`;

export const SelectMoreContainer = styled.div`
  position: relative;
  height: 100%;
`;

export const SelectMoreButtonText = styled.span`
  font-size: 14px;
  font-weight: 500;
  color: #303f9f;
`;

export const EmptyContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  flex: 1;
  width: 100%;
`;
export const TableHeaderContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-shrink: 0;
  background: #ffffff;
  z-index: 1;
  gap: 1rem;
`;

export const ReportContentWrapper = styled.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
`;

export const ButtonsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

export const PaginationTextContainer = styled.div`
  display: flex;
  align-items: center;
  color: #374151;
  font-weight: 400;
  font-size: 0.8rem;
  padding-bottom: 1rem;
`;
