import styled from "styled-components";
import { devices } from "../../../constants/AppConstants";
import { SearchBoxContainer } from "../../common/SearchBox/styles";

export const NavbarFilterDropdownContainer = styled.div`
  margin-top: 3.4rem;
  background-color: #FFFFFF;
  box-shadow: 0px 4px 6px 0px #0000000D;
  box-shadow: 0px 10px 15px 0px #0000001A;
  border-radius: 0.5rem;
  display: flex;
  flex-direction: column;
  min-width: 40vw;
  padding: 1.2rem;
  gap: 2rem;
  z-index: 2;

  .Navbar__dropdown {
    display: flex;
    justify-content: center;
  }

  .NavbarFilterDropdown__button {
    padding: 0.4rem 0.6rem;
  }

  @media screen and ${devices.mobile} {

    .Navbar__dropdown {
      display: none;
    }
  }
`
export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: ${props => props.isSearching ? "flex-start" : "space-between"};
  gap: ${props => props.isSearching ? "1rem" : ""};

  ${SearchBoxContainer} {
    width: ${props => props.isSearching ? "100%" : "30%"};
    transition: width 0.3s ease-in;
  }
`
export const HeaderFilterContainer = styled.div`
  display: flex;
  gap: 1rem;
`
export const SearchHeaderContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;

  .Back__icon {
    cursor: pointer;
  }
`
export const ContentContainer = styled.div`
  display: flex;
  justify-content: space-between;
  background-color: #ffffff;
  align-items: center;
`;
export const FilterContentContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: flex-end;
`
export const FiltersContainer = styled.div`
  display: flex;
`
export const ButtonsContainer = styled.div`
  display: flex;
  gap: 1rem;
`
export const ViewSelectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 40vw;
  gap: 1rem;
`
export const TabsContainer = styled.div`
  display: flex;
  justify-content: space-between;
  background-color: #ffffff;
  align-items: center;

  a {
    text-decoration: none;
  }
`;
